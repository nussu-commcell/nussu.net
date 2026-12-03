"use client";

import { useRef } from "react";
import { useScrollTargets } from "./useScrollTargets";
import { v } from "./fopUtil";

/** "Scroll Container": a 900px sticky stage whose photos fly in as the five triggers scroll past. */
export function Stage() {
  const ref = useRef<HTMLDivElement>(null);
  useScrollTargets(ref);
  return (
  <div ref={ref} className="framer-vz7jfe" data-framer-name="Scroll Container">
    <div className="framer-1qs82e4" data-framer-name="Sticky">
      <div className="framer-7obcw8" data-framer-name="Text">
        <div className="framer-1hjxgy4" data-framer-component-type="RichTextContainer" style={{ willChange: "transform", opacity: "1", transform: "none" }}>
          <h1 aria-label="Are you ready for FOP 2025?" style={v({ "--font-selector": "SGVsdmV0aWNhTmV1ZS1Cb2xk", "--framer-font-family": "\"HelveticaNeue-Bold\", sans-serif", "--framer-font-size": "92px", "--framer-letter-spacing": "-0.02em", "--framer-line-height": "85px", "--framer-text-alignment": "center", "--framer-text-color": "var(--token-4974cc63-f4cc-4716-8755-590f15f8c490, rgb(9, 79, 122))" })} className="framer-text">
            {"ARE YOU READY FOR"}
          </h1>
        </div>
        <div className="framer-i6rf9o" data-framer-component-type="RichTextContainer" style={{ willChange: "transform", opacity: "1", transform: "none" }}>
          <p style={v({ "--font-selector": "SGVsdmV0aWNhTmV1ZS1Cb2xk", "--framer-font-family": "\"HelveticaNeue-Bold\", sans-serif", "--framer-font-size": "92px", "--framer-letter-spacing": "-0.02em", "--framer-line-height": "85px", "--framer-text-alignment": "center", "--framer-text-color": "var(--token-4974cc63-f4cc-4716-8755-590f15f8c490, rgb(9, 79, 122))" })} className="framer-text">
            {"FOP 2025?"}
          </p>
        </div>
      </div>
      <div className="framer-1tk1z0z" data-framer-name="Grid Images">
        <div className="framer-1dqgres" data-framer-name="Image" draggable="false" style={{ willChange: "transform", opacity: "0", transform: "translateX(659px) translateY(399px)" }}>
          <div style={{ position: "absolute", borderRadius: "inherit", top: "0", right: "0", bottom: "0", left: "0" }}>
            <img width="800" height="530" src="/framer/IfzoyPCyPjfoMy0lWIillflO7Zw.jpg" alt="" style={{ display: "block", width: "100%", height: "100%", borderRadius: "inherit", objectPosition: "center", objectFit: "cover" }} draggable="false" />
          </div>
        </div>
        <div className="framer-1fh3l8j" data-framer-name="Image" draggable="false" style={{ willChange: "transform", opacity: "0", transform: "translateX(659px) translateY(-398px)" }}>
          <div style={{ position: "absolute", borderRadius: "inherit", top: "0", right: "0", bottom: "0", left: "0" }}>
            <img width="1000" height="667" src="/framer/6U8bQd2ynVTKAK8vMMsIo16yh0.jpg" alt="" style={{ display: "block", width: "100%", height: "100%", borderRadius: "inherit", objectPosition: "center", objectFit: "cover" }} draggable="false" />
          </div>
        </div>
        <div className="framer-1yait7z" data-framer-name="Image" draggable="false" style={{ willChange: "transform", opacity: "0", transform: "translateX(-658px) translateY(-399px)" }}>
          <div style={{ position: "absolute", borderRadius: "inherit", top: "0", right: "0", bottom: "0", left: "0" }}>
            <img src="/framer/UoyVp6i5e4s5m3lqANMTSkqBps.jpg" alt="random shape" style={{ display: "block", width: "100%", height: "100%", borderRadius: "inherit", objectPosition: "center", objectFit: "cover" }} draggable="false" />
          </div>
        </div>
        <div className="framer-o1dc8h" data-framer-name="Image" draggable="false" style={{ willChange: "transform", opacity: "0", transform: "translateX(-657px) translateY(399px)" }}>
          <div style={{ position: "absolute", borderRadius: "inherit", top: "0", right: "0", bottom: "0", left: "0" }}>
            <img src="/framer/fpXeVsxL9u7RIOIOpZ0b2OpP3Vg.jpg" alt="example two" style={{ display: "block", width: "100%", height: "100%", borderRadius: "inherit", objectPosition: "center", objectFit: "cover" }} draggable="false" />
          </div>
        </div>
        <div className="framer-ioq9x9" data-framer-name="Image" draggable="false" style={{ willChange: "transform", opacity: "0", transform: "translateX(-657px)" }}>
          <div style={{ position: "absolute", borderRadius: "inherit", top: "0", right: "0", bottom: "0", left: "0" }}>
            <img width="3860" height="2895" src="/framer/cddti1p3PkziqJo5ArUfnG5FMgo.jpg" alt="" style={{ display: "block", width: "100%", height: "100%", borderRadius: "inherit", objectPosition: "center", objectFit: "cover" }} draggable="false" />
          </div>
        </div>
        <div className="framer-13vzwe3" data-framer-name="Image" draggable="false" style={{ willChange: "transform", opacity: "0", transform: "translateX(659px)" }}>
          <div style={{ position: "absolute", borderRadius: "inherit", top: "0", right: "0", bottom: "0", left: "0" }}>
            <img width="2560" height="1707" src="/framer/JbEW0ih73NqzDRrZ8Zi8z0sGtaQ.jpg" alt="" style={{ display: "block", width: "100%", height: "100%", borderRadius: "inherit", objectPosition: "center", objectFit: "cover" }} draggable="false" />
          </div>
        </div>
        <div className="framer-1jk43gi" data-framer-name="Image" draggable="false" style={{ willChange: "transform", opacity: "0", transform: "translateY(398px)" }}>
          <div style={{ position: "absolute", borderRadius: "inherit", top: "0", right: "0", bottom: "0", left: "0" }}>
            <img width="1920" height="1281" src="/framer/B6AUgOEAnbpchjk6KUSCTHpUiHk.jpg" alt="" style={{ display: "block", width: "100%", height: "100%", borderRadius: "inherit", objectPosition: "right center", objectFit: "cover" }} draggable="false" />
          </div>
        </div>
        <div className="framer-1bko6ii" data-framer-name="Image" draggable="false" style={{ willChange: "transform", opacity: "0", transform: "translateX(-326px) translateY(-236px)" }}>
          <div style={{ position: "absolute", borderRadius: "inherit", top: "0", right: "0", bottom: "0", left: "0" }}>
            <img src="/framer/MZAMRPXSYtzcG9twaPw6PTvalfw.jpg" alt="image one" style={{ display: "block", width: "100%", height: "100%", borderRadius: "inherit", objectPosition: "center", objectFit: "cover" }} draggable="false" />
          </div>
        </div>
        <div className="framer-10i90fg" data-framer-name="Image" draggable="false" style={{ willChange: "transform", opacity: "0", transform: "translateY(-399px)" }}>
          <div style={{ position: "absolute", borderRadius: "inherit", top: "0", right: "0", bottom: "0", left: "0" }}>
            <img width="1280" height="853" src="/framer/xffdsgodb7A7c9gV4efdKi9I80.jpg" alt="" style={{ display: "block", width: "100%", height: "100%", borderRadius: "inherit", objectPosition: "center", objectFit: "cover" }} draggable="false" />
          </div>
        </div>
        <div className="framer-1gj2yze" data-framer-name="Image" draggable="false" style={{ willChange: "transform", opacity: "0", transform: "translateX(-326px) translateY(192px)" }}>
          <div style={{ position: "absolute", borderRadius: "inherit", top: "0", right: "0", bottom: "0", left: "0" }}>
            <img src="/framer/G0k3fT6rtPqZruG1qiSPW2dxODk.png" alt="abstract shape" style={{ display: "block", width: "100%", height: "100%", borderRadius: "inherit", objectPosition: "center", objectFit: "cover" }} draggable="false" />
          </div>
        </div>
        <div className="framer-1lhe2le" data-framer-name="Image" draggable="false" style={{ willChange: "transform", opacity: "0", transform: "translateX(329px) translateY(193px)" }}>
          <div style={{ position: "absolute", borderRadius: "inherit", top: "0", right: "0", bottom: "0", left: "0" }}>
            <img width="1920" height="850" src="/framer/4cr1mEoNy8AJziAFOTJnebBHeo.jpg" alt="" style={{ display: "block", width: "100%", height: "100%", borderRadius: "inherit", objectPosition: "64.4% 46.7%", objectFit: "cover" }} draggable="false" />
          </div>
        </div>
        <div className="framer-vui1ra" data-framer-name="Image" draggable="false" style={{ willChange: "transform", opacity: "0", transform: "translateX(331px) translateY(-236px)" }}>
          <div style={{ position: "absolute", borderRadius: "inherit", top: "0", right: "0", bottom: "0", left: "0" }}>
            <img src="/framer/xDi3pMODivzxZ8ZFqN9jcIv1w.png" alt="example" style={{ display: "block", width: "100%", height: "100%", borderRadius: "inherit", objectPosition: "center", objectFit: "cover" }} draggable="false" />
          </div>
        </div>
      </div>
      <div className="framer-o8hrbk" data-framer-name="Images">
        <div className="framer-1koprz5" data-framer-name="Image 1" draggable="false" style={{ willChange: "transform", opacity: "1", transform: "translateY(1082px)" }}>
          <div style={{ position: "absolute", borderRadius: "inherit", top: "0", right: "0", bottom: "0", left: "0" }}>
            <img width="1280" height="853" src="/framer/HMpV8LjdqG7KkiXbS2aRiAwzNVY.jpg" alt="" style={{ display: "block", width: "100%", height: "100%", borderRadius: "inherit", objectPosition: "center", objectFit: "cover" }} draggable="false" />
          </div>
        </div>
        <div className="framer-cj67fr" data-framer-name="Image 2" draggable="false" style={{ willChange: "transform", opacity: "1", transform: "translateY(1082px)" }}>
          <div style={{ position: "absolute", borderRadius: "inherit", top: "0", right: "0", bottom: "0", left: "0" }}>
            <img width="3639" height="2426" src="/framer/hVG9mA7ZZnqgCbDQA8KOgQW6Q.jpeg" alt="" style={{ display: "block", width: "100%", height: "100%", borderRadius: "inherit", objectPosition: "center", objectFit: "cover" }} draggable="false" />
          </div>
        </div>
        <div className="framer-1ccjyix" data-framer-name="Image 3" draggable="false" style={{ willChange: "transform", opacity: "1", transform: "translateY(1082px)" }}>
          <div style={{ position: "absolute", borderRadius: "inherit", top: "0", right: "0", bottom: "0", left: "0" }}>
            <img width="1204" height="808" src="/framer/CcvmaSKIqMC3DrCWO6nMs4ojoR4.jpg" alt="" style={{ display: "block", width: "100%", height: "100%", borderRadius: "inherit", objectPosition: "center", objectFit: "cover" }} draggable="false" />
          </div>
        </div>
      </div>
    </div>
    <div className="framer-1gbuubb" data-framer-name="Trigger 1" id="1" />
    <div className="framer-mtybsy" data-framer-name="Trigger 2" id="2" />
    <div className="framer-qjqzry" data-framer-name="Trigger 3" id="3" />
    <div className="framer-1xjsaa6" data-framer-name="Trigger 4" id="4" />
    <div className="framer-1rcm4xx" data-framer-name="Trigger 5" id="5" />
  </div>
  );
}
