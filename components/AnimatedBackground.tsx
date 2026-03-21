"use client";

import { useEffect, useRef } from "react";

interface Orb {
  x: number;
  y: number;
  r: number;
  dx: number;
  dy: number;
  color: string;
  alpha: number;
}

export default function AnimatedBackground() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animId: number;
    let w = 0;
    let h = 0;

    const colors = [
      "93, 197, 253",   // light blue
      "56, 178, 172",   // teal
      "59, 130, 246",   // blue
      "31, 58, 97",     // dark navy
      "147, 197, 253",  // soft blue
      "13, 148, 136",   // dark teal
    ];

    const orbs: Orb[] = [];

    function resize() {
      w = canvas!.width = window.innerWidth;
      h = canvas!.height = window.innerHeight;
    }

    function initOrbs() {
      orbs.length = 0;
      for (let i = 0; i < 7; i++) {
        orbs.push({
          x: Math.random() * w,
          y: Math.random() * h,
          r: 120 + Math.random() * 200,
          dx: (Math.random() - 0.5) * 0.6,
          dy: (Math.random() - 0.5) * 0.6,
          color: colors[i % colors.length],
          alpha: 0.08 + Math.random() * 0.12,
        });
      }
    }

    function draw() {
      ctx!.clearRect(0, 0, w, h);

      for (const orb of orbs) {
        orb.x += orb.dx;
        orb.y += orb.dy;

        // Bounce off edges with padding
        if (orb.x < -orb.r * 0.5) orb.dx = Math.abs(orb.dx);
        if (orb.x > w + orb.r * 0.5) orb.dx = -Math.abs(orb.dx);
        if (orb.y < -orb.r * 0.5) orb.dy = Math.abs(orb.dy);
        if (orb.y > h + orb.r * 0.5) orb.dy = -Math.abs(orb.dy);

        const gradient = ctx!.createRadialGradient(
          orb.x, orb.y, 0,
          orb.x, orb.y, orb.r
        );
        gradient.addColorStop(0, `rgba(${orb.color}, ${orb.alpha * 1.8})`);
        gradient.addColorStop(0.5, `rgba(${orb.color}, ${orb.alpha})`);
        gradient.addColorStop(1, `rgba(${orb.color}, 0)`);

        ctx!.beginPath();
        ctx!.arc(orb.x, orb.y, orb.r, 0, Math.PI * 2);
        ctx!.fillStyle = gradient;
        ctx!.fill();
      }

      animId = requestAnimationFrame(draw);
    }

    resize();
    initOrbs();
    draw();

    window.addEventListener("resize", () => {
      resize();
      initOrbs();
    });

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener("resize", resize);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      style={{
        position: "fixed",
        inset: 0,
        zIndex: 0,
        pointerEvents: "none",
      }}
    />
  );
}
