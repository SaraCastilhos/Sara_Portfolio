import { useEffect, useRef } from 'react';

interface KineticFieldProps {
  theme: 'light' | 'dark';
}

interface NodePoint {
  ox: number;
  oy: number;
  x: number;
  y: number;
  vx: number;
  vy: number;
  energy: number;
}

export function KineticField({ theme }: KineticFieldProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const parent = canvas.parentElement;
    if (!parent) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const isFinePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;

    let width = 0;
    let height = 0;
    let dpr = 1;
    let nodes: NodePoint[] = [];
    let rafId = 0;
    let isVisible = true;
    const startTime = performance.now();

    const pointer = { x: -9999, y: -9999, active: false };
    const isDark = theme === 'dark';

    const baseDotRgb = isDark ? [127, 184, 242] : [29, 78, 137];
    const activeRgb = isDark ? [244, 122, 158] : [223, 74, 116];
    const blueRgb = isDark ? [127, 184, 242] : [29, 78, 137];

    const buildGrid = () => {
      const rect = parent.getBoundingClientRect();
      width = Math.max(1, Math.floor(rect.width));
      height = Math.max(1, Math.floor(rect.height));
      dpr = Math.min(window.devicePixelRatio || 1, 2);

      canvas.width = width * dpr;
      canvas.height = height * dpr;
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      const spacing = width < 640 ? 44 : 40;
      const cols = Math.ceil(width / spacing) + 1;
      const rows = Math.ceil(height / spacing) + 1;
      const offsetX = (width - (cols - 1) * spacing) / 2;
      const offsetY = (height - (rows - 1) * spacing) / 2;

      nodes = [];
      for (let r = 0; r < rows; r++) {
        for (let c = 0; c < cols; c++) {
          const ox = offsetX + c * spacing;
          const oy = offsetY + r * spacing;
          nodes.push({ ox, oy, x: ox, y: oy, vx: 0, vy: 0, energy: 0 });
        }
      }
    };

    const drawStatic = () => {
      ctx.clearRect(0, 0, width, height);
      ctx.fillStyle = isDark ? 'rgba(127, 184, 242, 0.16)' : 'rgba(29, 78, 137, 0.14)';
      for (let i = 0; i < nodes.length; i++) {
        const n = nodes[i];
        ctx.beginPath();
        ctx.arc(n.ox, n.oy, 1.3, 0, Math.PI * 2);
        ctx.fill();
      }
    };

    buildGrid();

    if (prefersReduced) {
      drawStatic();
      const onResize = () => {
        buildGrid();
        drawStatic();
      };
      window.addEventListener('resize', onResize, { passive: true });
      return () => window.removeEventListener('resize', onResize);
    }

    const radius = 175;
    const radiusSq = radius * radius;
    const linkDist = 72;
    const linkDistSq = linkDist * linkDist;

    const tick = (now: number) => {
      if (!isVisible) {
        rafId = 0;
        return;
      }

      const elapsed = (now - startTime) * 0.001;
      ctx.clearRect(0, 0, width, height);

      const energized: NodePoint[] = [];

      for (let i = 0; i < nodes.length; i++) {
        const n = nodes[i];
        // Gentle autonomous sinusoidal wave traveling across the grid
        const wave = Math.sin(n.ox * 0.011 + n.oy * 0.008 - elapsed * 1.15);
        const ambientEnergy = wave > 0.68 ? (wave - 0.68) * 0.65 : 0;
        const ambientOffsetY = wave * 1.8;

        let targetX = n.ox;
        let targetY = n.oy + ambientOffsetY;
        let desiredEnergy = ambientEnergy;

        if (pointer.active) {
          const dx = n.ox - pointer.x;
          const dy = n.oy - pointer.y;
          const distSq = dx * dx + dy * dy;

          if (distSq < radiusSq && distSq > 0.1) {
            const dist = Math.sqrt(distSq);
            const force = 1 - dist / radius;
            const eased = force * force;
            const ripple = Math.sin(dist * 0.055 - elapsed * 4) * 3 * force;
            const push = eased * 22 + ripple;
            targetX = n.ox + (dx / dist) * push;
            targetY = n.oy + (dy / dist) * push;
            desiredEnergy = Math.max(desiredEnergy, eased);
          }
        }

        n.vx += (targetX - n.x) * 0.12;
        n.vy += (targetY - n.y) * 0.12;
        n.vx *= 0.78;
        n.vy *= 0.78;
        n.x += n.vx;
        n.y += n.vy;
        n.energy += (desiredEnergy - n.energy) * 0.14;

        if (n.energy > 0.16) {
          energized.push(n);
        }
      }

      // Draw delicate hairline links between energized nodes
      if (energized.length > 1) {
        ctx.lineWidth = 0.9;
        for (let i = 0; i < energized.length; i++) {
          const a = energized[i];
          for (let j = i + 1; j < energized.length; j++) {
            const b = energized[j];
            const dx = a.x - b.x;
            const dy = a.y - b.y;
            const dSq = dx * dx + dy * dy;
            if (dSq < linkDistSq) {
              const alpha =
                (1 - dSq / linkDistSq) * Math.min(a.energy, b.energy) * (isDark ? 0.45 : 0.36);
              ctx.strokeStyle = `rgba(${blueRgb[0]}, ${blueRgb[1]}, ${blueRgb[2]}, ${alpha.toFixed(3)})`;
              ctx.beginPath();
              ctx.moveTo(a.x, a.y);
              ctx.lineTo(b.x, b.y);
              ctx.stroke();
            }
          }
        }
      }

      // Draw base & energized dots
      for (let i = 0; i < nodes.length; i++) {
        const n = nodes[i];
        if (n.energy > 0.04) {
          const t = Math.min(1, n.energy * 1.2);
          const r = Math.round(blueRgb[0] + (activeRgb[0] - blueRgb[0]) * t);
          const g = Math.round(blueRgb[1] + (activeRgb[1] - blueRgb[1]) * t);
          const b = Math.round(blueRgb[2] + (activeRgb[2] - blueRgb[2]) * t);
          const alpha = (isDark ? 0.2 : 0.16) + t * 0.64;
          ctx.fillStyle = `rgba(${r}, ${g}, ${b}, ${alpha.toFixed(3)})`;
          ctx.beginPath();
          ctx.arc(n.x, n.y, 1.3 + t * 1.65, 0, Math.PI * 2);
          ctx.fill();
        } else {
          ctx.fillStyle = isDark
            ? `rgba(${baseDotRgb[0]}, ${baseDotRgb[1]}, ${baseDotRgb[2]}, 0.16)`
            : `rgba(${baseDotRgb[0]}, ${baseDotRgb[1]}, ${baseDotRgb[2]}, 0.15)`;
          ctx.beginPath();
          ctx.arc(n.x, n.y, 1.2, 0, Math.PI * 2);
          ctx.fill();
        }
      }

      rafId = requestAnimationFrame(tick);
    };

    const startLoop = () => {
      if (!rafId && isVisible) {
        rafId = requestAnimationFrame(tick);
      }
    };

    const onPointerMove = (e: PointerEvent) => {
      if (!isFinePointer || e.pointerType !== 'mouse') return;
      const rect = canvas.getBoundingClientRect();
      pointer.x = e.clientX - rect.left;
      pointer.y = e.clientY - rect.top;
      pointer.active = true;
    };

    const onPointerLeave = () => {
      pointer.active = false;
    };

    const onResize = () => {
      buildGrid();
    };

    const observer = new IntersectionObserver(
      (entries) => {
        isVisible = entries[0]?.isIntersecting ?? true;
        if (isVisible) {
          startLoop();
        } else if (rafId) {
          cancelAnimationFrame(rafId);
          rafId = 0;
        }
      },
      { threshold: 0 }
    );

    observer.observe(parent);
    parent.addEventListener('pointermove', onPointerMove, { passive: true });
    parent.addEventListener('pointerleave', onPointerLeave, { passive: true });
    window.addEventListener('resize', onResize, { passive: true });
    startLoop();

    return () => {
      if (rafId) cancelAnimationFrame(rafId);
      observer.disconnect();
      parent.removeEventListener('pointermove', onPointerMove);
      parent.removeEventListener('pointerleave', onPointerLeave);
      window.removeEventListener('resize', onResize);
    };
  }, [theme]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 h-full w-full"
    />
  );
}
