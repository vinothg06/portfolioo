import { useEffect, useRef, useState } from 'react';

const ORB_ITEMS = [
  'Python',
  'Generative AI',
  'LLM',
  'RAG',
  'Machine Learning',
  'Deep Learning',
  'Prompt Engineering',
  'NLP',
  'CNN',
  'GANs',
  'TensorFlow',
  'OpenCV',
  'ESP32',
  'Firebase',
  'Git & GitHub',
  'Front-End Tech',
];

interface Vec3 {
  x: number;
  y: number;
  z: number;
  label: string;
}

interface ProjectedNode {
  x: number;
  y: number;
  scale: number;
  alpha: number;
  z: number;
  label: string;
}

export function SkillOrb3D() {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [nodes, setNodes] = useState<ProjectedNode[]>([]);
  const [activeSkill, setActiveSkill] = useState<string>('Generative AI');
  const velRef = useRef({ rx: 0.004, ry: 0.008 });
  const pointsRef = useRef<Vec3[]>([]);

  useEffect(() => {
    const count = ORB_ITEMS.length;
    const goldenAngle = Math.PI * (3 - Math.sqrt(5));
    pointsRef.current = ORB_ITEMS.map((label, i) => {
      const y = 1 - (i / (count - 1)) * 2;
      const radiusAtY = Math.sqrt(1 - y * y);
      const theta = goldenAngle * i;
      return {
        x: Math.cos(theta) * radiusAtY,
        y,
        z: Math.sin(theta) * radiusAtY,
        label,
      };
    });

    const resizeCanvas = () => {
      const canvas = canvasRef.current;
      const container = containerRef.current;
      if (!canvas || !container) return;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = container.clientWidth * dpr;
      canvas.height = container.clientHeight * dpr;
      const ctx = canvas.getContext('2d');
      ctx?.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resizeCanvas();
    window.addEventListener('resize', resizeCanvas);

    let animId = 0;
    const tick = () => {
      const { rx, ry } = velRef.current;
      const cosX = Math.cos(rx);
      const sinX = Math.sin(rx);
      const cosY = Math.cos(ry);
      const sinY = Math.sin(ry);

      const container = containerRef.current;
      const w = container?.clientWidth ?? 360;
      const h = container?.clientHeight ?? 360;
      const radius = Math.min(w, h) * 0.34;

      const projected = pointsRef.current.map((p) => {
        const x1 = p.x * cosY - p.z * sinY;
        const z1 = p.x * sinY + p.z * cosY;
        const y2 = p.y * cosX - z1 * sinX;
        const z2 = p.y * sinX + z1 * cosX;

        p.x = x1;
        p.y = y2;
        p.z = z2;

        const perspective = 2.6 / (2.6 - z2);
        return {
          x: x1 * radius * perspective,
          y: y2 * radius * perspective,
          scale: Math.max(0.68, Math.min(1.16, perspective * 0.8)),
          alpha: Math.max(0.32, (z2 + 1.2) / 2.2),
          z: z2,
          label: p.label,
        };
      });

      // Draw 3D wireframe lattice lines connecting nearby skill nodes
      const canvas = canvasRef.current;
      const ctx = canvas?.getContext('2d');
      if (ctx && canvas) {
        ctx.clearRect(0, 0, w, h);
        const cx = w / 2;
        const cy = h / 2;

        ctx.save();
        ctx.translate(cx, cy);
        ctx.strokeStyle = 'rgba(56, 189, 248, 0.16)';
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.ellipse(0, 0, radius * 1.12, radius * 0.36, 0.25, 0, Math.PI * 2);
        ctx.stroke();

        ctx.strokeStyle = 'rgba(129, 140, 248, 0.16)';
        ctx.beginPath();
        ctx.ellipse(0, 0, radius * 1.12, radius * 0.36, -0.35, 0, Math.PI * 2);
        ctx.stroke();

        for (let i = 0; i < projected.length; i++) {
          for (let j = i + 1; j < projected.length; j++) {
            const dx = pointsRef.current[i].x - pointsRef.current[j].x;
            const dy = pointsRef.current[i].y - pointsRef.current[j].y;
            const dz = pointsRef.current[i].z - pointsRef.current[j].z;
            const dist = Math.sqrt(dx * dx + dy * dy + dz * dz);
            if (dist < 1.18) {
              const depthAlpha = Math.max(
                0.06,
                ((projected[i].alpha + projected[j].alpha) * 0.5) * (1 - dist / 1.18) * 0.45
              );
              ctx.strokeStyle = `rgba(56, 189, 248, ${depthAlpha.toFixed(3)})`;
              ctx.beginPath();
              ctx.moveTo(projected[i].x, projected[i].y);
              ctx.lineTo(projected[j].x, projected[j].y);
              ctx.stroke();
            }
          }
        }
        ctx.restore();
      }

      setNodes(projected);
      animId = requestAnimationFrame(tick);
    };

    tick();
    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener('resize', resizeCanvas);
    };
  }, []);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = containerRef.current?.getBoundingClientRect();
    if (!rect) return;
    const dx = (e.clientX - (rect.left + rect.width / 2)) / (rect.width / 2);
    const dy = (e.clientY - (rect.top + rect.height / 2)) / (rect.height / 2);
    velRef.current = {
      rx: -dy * 0.014,
      ry: dx * 0.017,
    };
  };

  const handleMouseLeave = () => {
    velRef.current = { rx: 0.004, ry: 0.008 };
  };

  return (
    <div
      ref={containerRef}
      className="skill-orb-stage"
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      aria-label="Interactive 3D Skills Sphere"
    >
      <div className="skill-orb-header">
        <span>3D Skill Constellation</span>
        <span>Move cursor to orbit</span>
      </div>
      <canvas ref={canvasRef} className="skill-orb-canvas" aria-hidden="true" />
      <div className="skill-orb-core" aria-hidden="true" />
      <div className="skill-orb-nodes">
        {nodes.map((node) => {
          const isSelected = activeSkill === node.label;
          return (
            <button
              key={node.label}
              type="button"
              onMouseEnter={() => setActiveSkill(node.label)}
              onClick={() => setActiveSkill(node.label)}
              className={`skill-orb-pill ${isSelected ? 'is-active' : ''}`}
              style={{
                transform: `translate3d(${node.x.toFixed(1)}px, ${node.y.toFixed(1)}px, 0) scale(${node.scale.toFixed(2)})`,
                opacity: isSelected ? 1 : node.alpha,
                zIndex: Math.round((node.z + 1.5) * 10),
              }}
            >
              {node.label}
            </button>
          );
        })}
      </div>
      <div className="skill-orb-caption">
        Active Node: <span>{activeSkill}</span>
      </div>
    </div>
  );
}
