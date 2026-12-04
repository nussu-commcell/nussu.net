import { chromium } from "playwright";
const b = await chromium.launch({ channel: "chromium", args: ["--use-gl=swiftshader", "--enable-unsafe-swiftshader", "--ignore-gpu-blocklist"] });
const p = await (await b.newContext({ viewport: { width: 1440, height: 900 } })).newPage();
await p.goto("http://localhost:3498/freshman"); await p.waitForTimeout(6000);
await p.mouse.move(1050, 550); await p.mouse.down();
for (let i=0;i<20;i++){ await p.mouse.move(1050-i*12, 550+i*4); await p.waitForTimeout(30);} 
await p.screenshot({ path: "qa/shots/redesign3/freshman-dragging-1440.png" });
await p.mouse.up(); await b.close();
