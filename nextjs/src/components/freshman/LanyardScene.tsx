"use client";

import { Canvas, extend, useFrame, useThree, type ThreeElement } from "@react-three/fiber";
import { Environment, Lightformer, useGLTF, useTexture } from "@react-three/drei";
import {
  BallCollider,
  CuboidCollider,
  Physics,
  RigidBody,
  useRopeJoint,
  useSphericalJoint,
  type RapierRigidBody,
} from "@react-three/rapier";
import { MeshLineGeometry, MeshLineMaterial } from "meshline";
import { useEffect, useMemo, useRef, useState } from "react";
import * as THREE from "three";

extend({ MeshLineGeometry, MeshLineMaterial });

declare module "@react-three/fiber" {
  interface ThreeElements {
    meshLineGeometry: ThreeElement<typeof MeshLineGeometry>;
    meshLineMaterial: ThreeElement<typeof MeshLineMaterial>;
  }
}

/* Instance props of the Framer Lanyard on /freshman */
const CAMERA_DISTANCE = 12;
const GRAVITY = 60;
const LIGHTING = 35;
const CARD_COLOR = "rgb(9, 10, 10)";
const CLIP_COLOR = "rgb(71, 71, 71)";
const FRONT_IMAGE = "/framer/LEMeC3BZL0uCkeLINvszfLIJAKo.jpg";
const STRING_IMAGE = "/framer/3SaLDDt92zINFLWBGcNfefmD4.png";
const GLB = "/framer/lanyard.glb";
const START: [number, number] = [1, 0]; // startPosition "right"
const FOV = 20;
const IMAGE_ASPECT = 0.757;

const EMPTY_PX = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mP8/x8AAwMCAO+ip1sAAAAASUVORK5CYII=";

function fit(img: { width: number; height: number }, mode: string, w: number, h: number) {
  const i = img.width / img.height;
  const a = w / h;
  if (mode === "stretch") return { width: w, height: h, x: 0, y: 0 };
  if (mode === "fill") {
    if (i > a) {
      const e = h * i;
      return { width: e, height: h, x: (w - e) / 2, y: 0 };
    }
    const e = w / i;
    return { height: e, width: w, y: (h - e) / 2, x: 0 };
  }
  if (i > a) {
    const e = w / i;
    return { width: w, height: e, y: (h - e) / 2, x: 0 };
  }
  const e = h * i;
  return { width: e, height: h, x: (w - e) / 2, y: 0 };
}

/** Card face: the front image fills the left half of a square canvas (as Framer builds it), flipped for the GLB UVs. */
function useCardFace() {
  const [src, setSrc] = useState("");
  useEffect(() => {
    let alive = true;
    const size = 1024; // Framer picks 512/1024 from the image size; a 258x371 photo gives 1024
    const img = new Image();
    img.onload = () => {
      if (!alive) return;
      const c = document.createElement("canvas");
      c.width = c.height = size;
      const ctx = c.getContext("2d");
      if (!ctx) return;
      ctx.fillStyle = CARD_COLOR;
      ctx.fillRect(0, 0, size, size);
      const f = fit(img, "fill", size / 2, size * IMAGE_ASPECT);
      ctx.save();
      ctx.beginPath();
      ctx.rect(0, 0, size / 2, size);
      ctx.clip();
      ctx.drawImage(img, f.x, f.y, f.width, f.height);
      ctx.restore();
      const flipped = document.createElement("canvas");
      flipped.width = flipped.height = size;
      const fctx = flipped.getContext("2d");
      if (!fctx) return;
      fctx.scale(1, -1);
      fctx.translate(0, -size);
      fctx.drawImage(c, 0, 0);
      setSrc(flipped.toDataURL());
    };
    img.src = FRONT_IMAGE;
    return () => {
      alive = false;
    };
  }, []);
  return src;
}

function prep(t: THREE.Texture | THREE.Texture[]) {
  for (const x of Array.isArray(t) ? t : [t]) {
    x.wrapS = x.wrapT = THREE.RepeatWrapping;
    x.anisotropy = 16;
  }
}

function Band({ cardSrc, onReady, shiftPx }: { cardSrc: string; onReady: () => void; shiftPx: number }) {
  const size = useThree((st) => st.size);
  const fixed = useRef<RapierRigidBody>(null);
  const j1 = useRef<RapierRigidBody>(null);
  const j2 = useRef<RapierRigidBody>(null);
  const j3 = useRef<RapierRigidBody>(null);
  const card = useRef<RapierRigidBody>(null);
  const line = useRef<THREE.Mesh>(null);
  const [drag, setDrag] = useState<THREE.Vector3 | false>(false);
  const [hovered, setHovered] = useState(false);
  const told = useRef(false);

  const { nodes } = useGLTF(GLB) as unknown as { nodes: Record<"card" | "clip" | "clamp", THREE.Mesh> };
  const cardTex = useTexture(cardSrc || EMPTY_PX, prep);
  const stringTex = useTexture(STRING_IMAGE, prep);
  const sim = stringTex.image as { width: number; height: number } | undefined;
  const stringAspect = sim ? sim.width / sim.height || 1 : 1;

  const curve = useMemo(() => {
    const c = new THREE.CatmullRomCurve3([new THREE.Vector3(), new THREE.Vector3(), new THREE.Vector3(), new THREE.Vector3()]);
    c.curveType = "chordal";
    return c;
  }, []);
  const [vec, ang, rot, dir] = useMemo(() => [new THREE.Vector3(), new THREE.Vector3(), new THREE.Vector3(), new THREE.Vector3()], []);

  useRopeJoint(fixed as never, j1 as never, [[0, 0, 0], [0, 0, 0], 1]);
  useRopeJoint(j1 as never, j2 as never, [[0, 0, 0], [0, 0, 0], 1]);
  useRopeJoint(j2 as never, j3 as never, [[0, 0, 0], [0, 0, 0], 1]);
  useSphericalJoint(j3 as never, card as never, [[0, 0, 0], [0, 1.5, 0]]);

  useEffect(() => {
    if (hovered) {
      document.body.style.cursor = drag ? "grabbing" : "grab";
      return () => void (document.body.style.cursor = "auto");
    }
  }, [hovered, drag]);

  useFrame((state, delta) => {
    if (drag) {
      vec.set(state.pointer.x, state.pointer.y, 0.5).unproject(state.camera);
      dir.copy(vec).sub(state.camera.position).normalize();
      vec.add(dir.multiplyScalar(state.camera.position.length()));
      [card, j1, j2, j3, fixed].forEach((r) => r.current?.wakeUp());
      card.current?.setNextKinematicTranslation({ x: vec.x - drag.x, y: vec.y - drag.y, z: vec.z - drag.z });
    }
    if (fixed.current && j1.current && j2.current && j3.current && card.current && line.current) {
      [j1, j2].forEach((r) => {
        const b = r.current as RapierRigidBody & { lerped?: THREE.Vector3 };
        if (!b.lerped) b.lerped = new THREE.Vector3().copy(b.translation() as THREE.Vector3);
        const clamped = Math.max(0.1, Math.min(1, b.lerped.distanceTo(b.translation() as THREE.Vector3)));
        // Framer does not cap the factor; on a long frame it exceeds 1 and the rope diverges, so cap it
        b.lerped.lerp(b.translation() as THREE.Vector3, Math.min(1, delta * (0 + clamped * (50 - 0))));
      });
      const l1 = (j1.current as RapierRigidBody & { lerped: THREE.Vector3 }).lerped;
      const l2 = (j2.current as RapierRigidBody & { lerped: THREE.Vector3 }).lerped;
      curve.points[0].copy(j3.current.translation() as THREE.Vector3);
      curve.points[1].copy(l2);
      curve.points[2].copy(l1);
      curve.points[3].copy(fixed.current.translation() as THREE.Vector3);
      (line.current.geometry as MeshLineGeometry).setPoints(curve.getPoints(32));
      ang.copy(card.current.angvel() as THREE.Vector3);
      rot.copy(card.current.rotation() as unknown as THREE.Vector3);
      card.current.setAngvel({ x: ang.x, y: ang.y - rot.y * 0.25, z: ang.z }, true);
      if (!told.current) {
        told.current = true;
        onReady();
      }
    }
  });

  const body = { canSleep: true, colliders: false as const, angularDamping: 4, linearDamping: 4 };
  const [sx, sy] = START;

  return (
    <>
      <group position={[(shiftPx * 2 * CAMERA_DISTANCE * Math.tan((FOV / 2) * (Math.PI / 180))) / size.height, 4, 0]}>
        <RigidBody ref={fixed} {...body} type="fixed" />
        <RigidBody position={[sx * 0.5, sy * 0.5, 0]} ref={j1} {...body}>
          <BallCollider args={[0.1]} />
        </RigidBody>
        <RigidBody position={[sx, sy, 0]} ref={j2} {...body}>
          <BallCollider args={[0.1]} />
        </RigidBody>
        <RigidBody position={[sx * 1.5, sy * 1.5, 0]} ref={j3} {...body}>
          <BallCollider args={[0.1]} />
        </RigidBody>
        <RigidBody position={[sx * 2, sy * 2, 0]} ref={card} {...body} type={drag ? "kinematicPosition" : "dynamic"}>
          <CuboidCollider args={[0.8, 1.125, 0.01]} />
          <group
            scale={2.25}
            position={[0, -1.2, -0.05]}
            onPointerOver={() => setHovered(true)}
            onPointerOut={() => setHovered(false)}
            onPointerUp={(e) => {
              (e.target as Element).releasePointerCapture(e.pointerId);
              setDrag(false);
              e.stopPropagation();
            }}
            onPointerDown={(e) => {
              (e.target as Element).setPointerCapture(e.pointerId);
              if (card.current) setDrag(new THREE.Vector3().copy(e.point).sub(vec.copy(card.current.translation() as THREE.Vector3)));
              e.stopPropagation();
            }}
            onPointerMove={(e) => {
              if (drag) e.stopPropagation();
            }}
          >
            <mesh geometry={nodes.card.geometry}>
              <meshPhysicalMaterial color="#ffffff" map={cardTex} clearcoat={1} clearcoatRoughness={0.15} roughness={0.9} metalness={0.8} />
            </mesh>
            <mesh geometry={nodes.clip.geometry}>
              <meshPhysicalMaterial color={CLIP_COLOR} roughness={0.3} metalness={0.8} />
            </mesh>
            <mesh geometry={nodes.clamp.geometry}>
              <meshPhysicalMaterial color={CLIP_COLOR} roughness={0.3} metalness={0.8} />
            </mesh>
          </group>
        </RigidBody>
      </group>
      <mesh ref={line}>
        <meshLineGeometry />
        <meshLineMaterial
          args={[{ resolution: new THREE.Vector2(1, 1) }]}
          color="#ffffff"
          depthTest={false}
          resolution={[size.width, size.height]}
          useMap={1}
          map={stringTex}
          repeat={[-17 / stringAspect, 1]}
          lineWidth={1}
        />
      </mesh>
    </>
  );
}

function Camera() {
  useFrame(({ camera }) => {
    camera.position.set(0, 0, CAMERA_DISTANCE);
  });
  return null;
}

export default function LanyardScene({ onReady, shiftPx = 0 }: { onReady: () => void; shiftPx?: number }) {
  const cardSrc = useCardFace();
  const k = 1 + (LIGHTING - 50) / 50;
  return (
    <Canvas
      camera={{ position: [0, 0, CAMERA_DISTANCE], fov: FOV }}
      gl={{ alpha: true }}
      onCreated={({ gl }) => gl.setClearColor(new THREE.Color(0), 0)}
      style={{ touchAction: "none" }}
    >
      <Camera />
      <ambientLight intensity={Math.PI * k} />
      <Physics gravity={[0, -GRAVITY, 0]} timeStep={1 / 60}>
        {cardSrc ? <Band cardSrc={cardSrc} onReady={onReady} shiftPx={shiftPx} /> : null}
      </Physics>
      <Environment blur={0.75}>
        <Lightformer intensity={2 * k} color="white" position={[0, -1, 5]} rotation={[0, 0, Math.PI / 3]} scale={[100, 0.1, 1]} />
        <Lightformer intensity={3 * k} color="white" position={[-1, -1, 1]} rotation={[0, 0, Math.PI / 3]} scale={[100, 0.1, 1]} />
        <Lightformer intensity={3 * k} color="white" position={[1, 1, 1]} rotation={[0, 0, Math.PI / 3]} scale={[100, 0.1, 1]} />
        <Lightformer intensity={10 * k} color="white" position={[-10, 0, 14]} rotation={[0, Math.PI / 2, Math.PI / 3]} scale={[100, 10, 1]} />
      </Environment>
    </Canvas>
  );
}
