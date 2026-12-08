import { useEffect, useRef } from 'react';

interface ProjectMini3DProps {
  mode: 'hardware' | 'vision' | 'audio';
}

export function ProjectMini3D({ mode }: ProjectMini3DProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animId = 0;
    let time = 0;

    const resize = () => {
      const parent = canvas.parentElement;
      if (!parent) return;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = parent.clientWidth * dpr;
      canvas.height = parent.clientHeight * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();
    window.addEventListener('resize', resize);

    const drawHardware = (w: number, h: number, t: number) => {
      const cx = w * 0.5;
      const cy = h * 0.52;

      // Tilted 3D radar rings
      for (let r = 1; r <= 3; r++) {
        ctx.beginPath();
        ctx.ellipse(cx, cy, r * 36, r * 14, 0, 0, Math.PI * 2);
        ctx.strokeStyle = `rgba(56, 189, 248, ${0.38 - r * 0.08})`;
        ctx.lineWidth = 1;
        ctx.stroke();
      }

      // Rotating 3D wireframe cube (ESP32 module)
      const size = 24;
      const verts = [
        [-1, -0.55, -1],
        [1, -0.55, -1],
        [1, 0.55, -1],
        [-1, 0.55, -1],
        [-1, -0.55, 1],
        [1, -0.55, 1],
        [1, 0.55, 1],
        [-1, 0.55, 1],
      ];
      const edges = [
        [0, 1], [1, 2], [2, 3], [3, 0],
        [4, 5], [5, 6], [6, 7], [7, 4],
        [0, 4], [1, 5], [2, 6], [3, 7],
      ];

      const cosY = Math.cos(t * 0.9);
      const sinY = Math.sin(t * 0.9);
      const cosX = Math.cos(0.45);
      const sinX = Math.sin(0.45);

      const projected = verts.map(([x, y, z]) => {
        const rx = x * cosY - z * sinY;
        const rz = x * sinY + z * cosY;
        const ry = y * cosX - rz * sinX;
        const rz2 = y * sinX + rz * cosX;
        const scale = 3.2 / (3.2 + rz2 * 0.45);
        return [cx + rx * size * scale, cy - 6 + ry * size * scale];
      });

      ctx.strokeStyle = '#38bdf8';
      ctx.lineWidth = 1.6;
      edges.forEach(([a, b]) => {
        ctx.beginPath();
        ctx.moveTo(projected[a][0], projected[a][1]);
        ctx.lineTo(projected[b][0], projected[b][1]);
        ctx.stroke();
      });

      // Pulsing GPS ping wave
      const pulse = (t * 0.8) % 1;
      ctx.beginPath();
      ctx.ellipse(cx, cy, 18 + pulse * 95, 7 + pulse * 36, 0, 0, Math.PI * 2);
      ctx.strokeStyle = `rgba(45, 212, 191, ${(1 - pulse) * 0.7})`;
      ctx.lineWidth = 1.5;
      ctx.stroke();
    };

    const drawVision = (w: number, h: number, t: number) => {
      const cx = w * 0.5;
      const cy = h * 0.5;

      // 3D sphere wireframe mesh representing facial geometry scan
      const rings = 6;
      const segs = 12;
      const radius = Math.min(w, h) * 0.34;
      const rotY = t * 0.7;

      const pts: { x: number; y: number; z: number }[] = [];
      for (let i = 0; i <= rings; i++) {
        const phi = (i / rings) * Math.PI;
        for (let j = 0; j < segs; j++) {
          const theta = (j / segs) * Math.PI * 2 + rotY;
          const x = Math.sin(phi) * Math.cos(theta) * radius * 0.82;
          const y = Math.cos(phi) * radius;
          const z = Math.sin(phi) * Math.sin(theta) * radius * 0.82;
          pts.push({ x, y, z });
        }
      }

      pts.forEach((p) => {
        const depth = (p.z + radius) / (2 * radius);
        ctx.beginPath();
        ctx.arc(cx + p.x, cy + p.y, 1.3 + depth * 1.6, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(129, 140, 248, ${0.2 + depth * 0.75})`;
        ctx.fill();
      });

      // Horizontal laser scan bar
      const scanY = cy + Math.sin(t * 1.7) * radius * 0.92;
      const grad = ctx.createLinearGradient(cx - 90, scanY, cx + 90, scanY);
      grad.addColorStop(0, 'rgba(56, 189, 248, 0)');
      grad.addColorStop(0.5, 'rgba(56, 189, 248, 0.95)');
      grad.addColorStop(1, 'rgba(56, 189, 248, 0)');
      ctx.strokeStyle = grad;
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(cx - 95, scanY);
      ctx.lineTo(cx + 95, scanY);
      ctx.stroke();
    };

    const drawAudio = (w: number, h: number, t: number) => {
      const cols = 22;
      const rows = 5;
      const startX = w * 0.14;
      const spanW = w * 0.72;
      const baseY = h * 0.74;

      for (let r = rows - 1; r >= 0; r--) {
        const depthFactor = 1 - r * 0.14;
        const yOffset = r * 11;
        for (let c = 0; c < cols; c++) {
          const x = startX + (c / (cols - 1)) * spanW + r * 3;
          const wave =
            Math.sin(t * 2.4 + c * 0.45 + r * 0.6) * 16 +
            Math.cos(t * 1.6 - c * 0.3) * 10;
          const barH = Math.max(8, (24 + wave) * depthFactor);

          ctx.fillStyle =
            r === 0
              ? 'rgba(45, 212, 191, 0.85)'
              : `rgba(56, 189, 248, ${0.55 - r * 0.09})`;
          ctx.fillRect(x - 3, baseY - yOffset - barH, 6 * depthFactor, barH);
        }
      }
    };

    const render = () => {
      time += 0.016;
      const w = canvas.clientWidth;
      const h = canvas.clientHeight;
      ctx.clearRect(0, 0, w, h);

      if (mode === 'hardware') drawHardware(w, h, time);
      else if (mode === 'vision') drawVision(w, h, time);
      else drawAudio(w, h, time);

      animId = requestAnimationFrame(render);
    };

    render();

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener('resize', resize);
    };
  }, [mode]);

  return (
    <div className="project-mini3d-wrap" aria-hidden="true">
      <canvas ref={canvasRef} className="project-mini3d-canvas" />
    </div>
  );
}
