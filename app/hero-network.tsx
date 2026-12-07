"use client";

import { useEffect, useRef } from "react";

const points = Array.from({length: 56}, (_, i) => {
  const wave = (offset: number) => (Math.sin((i + 1) * offset) * 10000) % 1;
  const x = Math.abs(wave(73.37));
  return {x: i % 2 ? 1 - x * .36 : x * .36, y: .055 + Math.abs(wave(19.13)) * .67, depth: .25 + Math.abs(wave(37.41)) * .75};
});
const rows = [0, .032, .072, .124, .19, .275, .385, .52, .69, .88];
const lanes = Array.from({length: 23}, (_, i) => i - 11);

export function HeroNetwork() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const canvas = canvasRef.current;
    const hero = canvas?.parentElement;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !hero || !ctx) return;
    const motion = matchMedia("(prefers-reduced-motion: reduce)");
    let width = 0, height = 0, frame = 0;
    let x = 0, y = 0, targetX = 0, targetY = 0;

    function paint() {
      frame = 0;
      if (!ctx || !width || !height) return;
      x += (targetX - x) * .16;
      y += (targetY - y) * .16;
      ctx.clearRect(0, 0, width, height);
      const floor = (lane: number, depth: number) => {
        const scale = 1 / (1 + 6 * depth);
        return {x: width * .52 + (lane * width * .105 + x * 20) * scale,
          y: height * .48 + (height * .61 + y * 12) * scale, scale};
      };
      ctx.lineWidth = .8;
      ctx.strokeStyle = "rgba(119,183,255,.24)";
      ctx.beginPath();
      for (const lane of lanes) {
        const near = floor(lane, 0), far = floor(lane, 1.3);
        ctx.moveTo(near.x, near.y); ctx.lineTo(far.x, far.y);
      }
      for (const depth of rows) {
        const left = floor(-14, depth), right = floor(14, depth);
        ctx.moveTo(left.x, left.y); ctx.lineTo(right.x, right.y);
      }
      ctx.stroke();
      ctx.fillStyle = "rgba(155,213,255,.72)";
      for (const [j, depth] of rows.entries()) for (const lane of lanes) {
        if ((lane * lane + j * 3) % 7 > 1) continue;
        const p = floor(lane, depth);
        ctx.beginPath(); ctx.arc(p.x, p.y, .8 + p.scale * 2, 0, Math.PI * 2); ctx.fill();
      }

      const nodes = points.map(p => ({x: p.x * width + x * p.depth * 14, y: p.y * height + y * p.depth * 12, depth:p.depth}));
      const reach = Math.min(107, Math.max(49, width * .11));
      ctx.strokeStyle = "rgba(135,198,255,.27)";
      ctx.beginPath();
      nodes.forEach((node, i) => {
        let edges = 0;
        for (let j = i + 1; j < nodes.length && edges < 3; j++) {
          const other = nodes[j];
          const distance = Math.hypot(node.x - other.x, node.y - other.y);
          if (distance < 12 || distance > reach) continue;
          ctx.moveTo(node.x, node.y); ctx.lineTo(other.x, other.y); edges++;
        }
      });
      ctx.stroke();
      for (const p of nodes) {
        ctx.beginPath();
        ctx.fillStyle = "rgba(100,190,255,.17)";
        ctx.arc(p.x,p.y,2 + p.depth * 3.8,0,Math.PI * 2); ctx.fill();
        ctx.beginPath();
        ctx.fillStyle = "rgba(186,227,255,.82)";
        ctx.arc(p.x,p.y,.7 + p.depth * 1.8,0,Math.PI * 2); ctx.fill();
      }
      if (!motion.matches && Math.abs(targetX - x) + Math.abs(targetY - y) > .004) schedule();
    }
    function schedule() {
      if (!frame) frame = requestAnimationFrame(paint);
    }
    function resize() {
      if (!canvas || !ctx) return;
      ({width, height} = canvas.getBoundingClientRect());
      const ratio = Math.min(devicePixelRatio || 1, 1.5);
      canvas.width = Math.round(width * ratio);
      canvas.height = Math.round(height * ratio);
      ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
      schedule();
    }
    function move(event: PointerEvent) {
      if (motion.matches || event.pointerType === "touch" || !hero) return;
      const bounds = hero.getBoundingClientRect();
      targetX = (event.clientX - bounds.left) / bounds.width * 2 - 1;
      targetY = (event.clientY - bounds.top) / bounds.height * 2 - 1;
      schedule();
    }
    function reset() {
      targetX = 0; targetY = 0;
      if (motion.matches) { x = 0; y = 0; }
      schedule();
    }

    const observer = new ResizeObserver(resize);
    observer.observe(hero);
    hero.addEventListener("pointermove", move, {passive:true});
    hero.addEventListener("pointerleave", reset);
    motion.addEventListener("change", reset);
    resize();
    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
      hero.removeEventListener("pointermove", move);
      hero.removeEventListener("pointerleave", reset);
      motion.removeEventListener("change", reset);
    };
  }, []);
  return <canvas ref={canvasRef} className="hero-network" aria-hidden="true"/>;
}
