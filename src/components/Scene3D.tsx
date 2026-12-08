import { useEffect, useRef } from 'react';
import * as THREE from 'three';

interface Scene3DProps {
  scrollProgress: number;
}

export function Scene3D({ scrollProgress }: Scene3DProps) {
  const mountRef = useRef<HTMLDivElement>(null);
  const scrollRef = useRef(scrollProgress);

  useEffect(() => {
    scrollRef.current = scrollProgress;
  }, [scrollProgress]);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    const scene = new THREE.Scene();
    scene.fog = new THREE.FogExp2(0x040711, 0.036);

    const camera = new THREE.PerspectiveCamera(
      54,
      window.innerWidth / window.innerHeight,
      0.1,
      120
    );
    camera.position.set(0, 0.2, 11.5);

    const renderer = new THREE.WebGLRenderer({
      antialias: true,
      alpha: true,
      powerPreference: 'high-performance',
    });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.setClearColor(0x040711, 1);
    container.appendChild(renderer.domElement);

    // Lighting for solid crystal facets
    const ambientLight = new THREE.AmbientLight(0x88b4ff, 0.7);
    scene.add(ambientLight);

    const cyanLight = new THREE.PointLight(0x38bdf8, 4.5, 28);
    cyanLight.position.set(6, 5, 6);
    scene.add(cyanLight);

    const indigoLight = new THREE.PointLight(0x818cf8, 4.0, 28);
    indigoLight.position.set(-6, -4, 5);
    scene.add(indigoLight);

    const tealLight = new THREE.PointLight(0x2dd4bf, 3.0, 24);
    tealLight.position.set(0, 6, -4);
    scene.add(tealLight);

    // Main Neural Core Group
    const coreGroup = new THREE.Group();
    coreGroup.position.set(2.3, 0.1, 0);
    scene.add(coreGroup);

    // Inner glowing translucent crystal
    const innerGeo = new THREE.IcosahedronGeometry(1.55, 1);
    const innerMat = new THREE.MeshPhysicalMaterial({
      color: 0x0ea5e9,
      emissive: 0x1e3a8a,
      emissiveIntensity: 0.55,
      roughness: 0.18,
      metalness: 0.75,
      transparent: true,
      opacity: 0.42,
      flatShading: true,
    });
    const innerMesh = new THREE.Mesh(innerGeo, innerMat);
    coreGroup.add(innerMesh);

    // Outer geodesic wireframe
    const outerGeo = new THREE.IcosahedronGeometry(2.15, 1);
    const outerWireGeo = new THREE.WireframeGeometry(outerGeo);
    const outerWireMat = new THREE.LineBasicMaterial({
      color: 0x38bdf8,
      transparent: true,
      opacity: 0.42,
    });
    const outerWire = new THREE.LineSegments(outerWireGeo, outerWireMat);
    coreGroup.add(outerWire);

    // Core vertex dots
    const corePointsMat = new THREE.PointsMaterial({
      color: 0x7dd3fc,
      size: 0.085,
      transparent: true,
      opacity: 0.9,
      blending: THREE.AdditiveBlending,
    });
    const corePoints = new THREE.Points(outerGeo, corePointsMat);
    coreGroup.add(corePoints);

    // Orbital Gyroscope Rings
    const createOrbitRing = (radius: number, color: number, tiltX: number, tiltY: number) => {
      const ringGeo = new THREE.TorusGeometry(radius, 0.014, 12, 120);
      const ringMat = new THREE.MeshBasicMaterial({
        color,
        transparent: true,
        opacity: 0.48,
      });
      const ring = new THREE.Mesh(ringGeo, ringMat);
      ring.rotation.set(tiltX, tiltY, 0);
      return ring;
    };

    const ring1 = createOrbitRing(2.85, 0x38bdf8, Math.PI * 0.36, 0.25);
    const ring2 = createOrbitRing(3.35, 0x818cf8, -Math.PI * 0.28, -0.4);
    const ring3 = createOrbitRing(3.85, 0x2dd4bf, Math.PI * 0.48, 0.85);
    coreGroup.add(ring1, ring2, ring3);

    // Satellite nodes riding on rings
    const satGeo = new THREE.OctahedronGeometry(0.11, 0);
    const satMatCyan = new THREE.MeshBasicMaterial({ color: 0x38bdf8 });
    const satMatTeal = new THREE.MeshBasicMaterial({ color: 0x2dd4bf });
    const satMatIndigo = new THREE.MeshBasicMaterial({ color: 0xa5b4fc });

    const sat1 = new THREE.Mesh(satGeo, satMatCyan);
    const sat2 = new THREE.Mesh(satGeo, satMatTeal);
    const sat3 = new THREE.Mesh(satGeo, satMatIndigo);
    ring1.add(sat1);
    ring2.add(sat2);
    ring3.add(sat3);

    // Synaptic Constellation Network
    const nodeCount = 96;
    const nodePositions = new Float32Array(nodeCount * 3);
    const nodeVelocities: THREE.Vector3[] = [];

    for (let i = 0; i < nodeCount; i++) {
      const i3 = i * 3;
      nodePositions[i3] = (Math.random() - 0.5) * 24;
      nodePositions[i3 + 1] = (Math.random() - 0.5) * 16;
      nodePositions[i3 + 2] = (Math.random() - 0.5) * 14 - 3;
      nodeVelocities.push(
        new THREE.Vector3(
          (Math.random() - 0.5) * 0.006,
          (Math.random() - 0.5) * 0.006,
          (Math.random() - 0.5) * 0.004
        )
      );
    }

    const netGeo = new THREE.BufferGeometry();
    netGeo.setAttribute('position', new THREE.BufferAttribute(nodePositions, 3));
    const netMat = new THREE.PointsMaterial({
      color: 0x67e8f9,
      size: 0.09,
      transparent: true,
      opacity: 0.72,
      blending: THREE.AdditiveBlending,
    });
    const netPoints = new THREE.Points(netGeo, netMat);
    scene.add(netPoints);

    // Dynamic line segments connecting nearby nodes
    const maxSegments = nodeCount * nodeCount;
    const linePositions = new Float32Array(maxSegments * 6);
    const lineColors = new Float32Array(maxSegments * 6);
    const lineGeo = new THREE.BufferGeometry();
    lineGeo.setAttribute('position', new THREE.BufferAttribute(linePositions, 3));
    lineGeo.setAttribute('color', new THREE.BufferAttribute(lineColors, 3));

    const lineMat = new THREE.LineBasicMaterial({
      vertexColors: true,
      transparent: true,
      opacity: 0.24,
      blending: THREE.AdditiveBlending,
    });
    const netLines = new THREE.LineSegments(lineGeo, lineMat);
    scene.add(netLines);

    // Distant Starfield Dust
    const starCount = 520;
    const starPositions = new Float32Array(starCount * 3);
    const starColors = new Float32Array(starCount * 3);
    const c1 = new THREE.Color(0x38bdf8);
    const c2 = new THREE.Color(0x818cf8);
    const c3 = new THREE.Color(0x2dd4bf);

    for (let i = 0; i < starCount; i++) {
      const i3 = i * 3;
      starPositions[i3] = (Math.random() - 0.5) * 44;
      starPositions[i3 + 1] = (Math.random() - 0.5) * 32;
      starPositions[i3 + 2] = (Math.random() - 0.5) * 34 - 8;

      const pick = i % 3 === 0 ? c1 : i % 3 === 1 ? c2 : c3;
      starColors[i3] = pick.r;
      starColors[i3 + 1] = pick.g;
      starColors[i3 + 2] = pick.b;
    }

    const starGeo = new THREE.BufferGeometry();
    starGeo.setAttribute('position', new THREE.BufferAttribute(starPositions, 3));
    starGeo.setAttribute('color', new THREE.BufferAttribute(starColors, 3));
    const starMat = new THREE.PointsMaterial({
      size: 0.055,
      vertexColors: true,
      transparent: true,
      opacity: 0.55,
      blending: THREE.AdditiveBlending,
    });
    const stars = new THREE.Points(starGeo, starMat);
    scene.add(stars);

    // Mouse parallax
    const pointer = { x: 0, y: 0, targetX: 0, targetY: 0 };
    const handlePointerMove = (e: PointerEvent) => {
      pointer.targetX = (e.clientX / window.innerWidth) * 2 - 1;
      pointer.targetY = -(e.clientY / window.innerHeight) * 2 + 1;
    };
    window.addEventListener('pointermove', handlePointerMove, { passive: true });

    const handleResize = () => {
      camera.aspect = window.innerWidth / window.innerHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(window.innerWidth, window.innerHeight);
      renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    };
    window.addEventListener('resize', handleResize);

    const clock = new THREE.Clock();
    let frameId = 0;

    const animate = () => {
      frameId = requestAnimationFrame(animate);
      const t = clock.getElapsedTime();
      const s = scrollRef.current;

      pointer.x += (pointer.targetX - pointer.x) * 0.055;
      pointer.y += (pointer.targetY - pointer.y) * 0.055;

      // Scroll-reactive choreography of the 3D Neural Core
      const isNarrow = window.innerWidth < 960;
      const baseX = isNarrow ? 0 : Math.sin(s * Math.PI * 1.4) * -3.4 + 2.5 * (1 - Math.min(s * 2, 1));
      const baseY = isNarrow ? 1.5 - s * 2.2 : Math.cos(s * Math.PI) * 0.5 - s * 0.4;
      const baseZ = -s * 2.6;

      coreGroup.position.x += (baseX - coreGroup.position.x) * 0.05;
      coreGroup.position.y += (baseY - coreGroup.position.y) * 0.05;
      coreGroup.position.z += (baseZ - coreGroup.position.z) * 0.05;

      const scaleTarget = isNarrow ? 0.68 : 1 - s * 0.14;
      coreGroup.scale.setScalar(scaleTarget);

      // Core rotations
      innerMesh.rotation.y = t * 0.24 + pointer.x * 0.35;
      innerMesh.rotation.x = t * 0.14 + pointer.y * 0.25;
      outerWire.rotation.y = -t * 0.16 + pointer.x * 0.28;
      outerWire.rotation.z = t * 0.1;
      corePoints.rotation.copy(outerWire.rotation);

      ring1.rotation.z = t * 0.32;
      ring2.rotation.z = -t * 0.24;
      ring3.rotation.z = t * 0.18;

      sat1.position.set(Math.cos(t * 1.1) * 2.85, Math.sin(t * 1.1) * 2.85, 0);
      sat2.position.set(Math.cos(-t * 0.85) * 3.35, Math.sin(-t * 0.85) * 3.35, 0);
      sat3.position.set(Math.cos(t * 0.65) * 3.85, Math.sin(t * 0.65) * 3.85, 0);

      // Update synaptic particle network
      const posAttr = netGeo.getAttribute('position') as THREE.BufferAttribute;
      const posArr = posAttr.array as Float32Array;
      for (let i = 0; i < nodeCount; i++) {
        const i3 = i * 3;
        posArr[i3] += nodeVelocities[i].x;
        posArr[i3 + 1] += nodeVelocities[i].y;
        posArr[i3 + 2] += nodeVelocities[i].z;

        if (posArr[i3] > 12 || posArr[i3] < -12) nodeVelocities[i].x *= -1;
        if (posArr[i3 + 1] > 8 || posArr[i3 + 1] < -8) nodeVelocities[i].y *= -1;
        if (posArr[i3 + 2] > 4 || posArr[i3 + 2] < -10) nodeVelocities[i].z *= -1;
      }
      posAttr.needsUpdate = true;

      // Update connecting edges
      let lineIndex = 0;
      const thresholdSq = 11.5;
      for (let i = 0; i < nodeCount; i++) {
        const ix = posArr[i * 3];
        const iy = posArr[i * 3 + 1];
        const iz = posArr[i * 3 + 2];
        for (let j = i + 1; j < nodeCount; j++) {
          const jx = posArr[j * 3];
          const jy = posArr[j * 3 + 1];
          const jz = posArr[j * 3 + 2];
          const dx = ix - jx;
          const dy = iy - jy;
          const dz = iz - jz;
          const distSq = dx * dx + dy * dy + dz * dz;
          if (distSq < thresholdSq) {
            const alpha = 1 - distSq / thresholdSq;
            const offset = lineIndex * 6;
            linePositions[offset] = ix;
            linePositions[offset + 1] = iy;
            linePositions[offset + 2] = iz;
            linePositions[offset + 3] = jx;
            linePositions[offset + 4] = jy;
            linePositions[offset + 5] = jz;

            lineColors[offset] = 0.22 * alpha;
            lineColors[offset + 1] = 0.74 * alpha;
            lineColors[offset + 2] = 0.97 * alpha;
            lineColors[offset + 3] = 0.51 * alpha;
            lineColors[offset + 4] = 0.55 * alpha;
            lineColors[offset + 5] = 0.97 * alpha;
            lineIndex++;
          }
        }
      }
      lineGeo.setDrawRange(0, lineIndex * 2);
      (lineGeo.getAttribute('position') as THREE.BufferAttribute).needsUpdate = true;
      (lineGeo.getAttribute('color') as THREE.BufferAttribute).needsUpdate = true;

      // Subtle starfield drift + camera parallax
      stars.rotation.y = t * 0.015 + s * 0.25;
      stars.rotation.x = pointer.y * 0.04;

      camera.position.x = pointer.x * 0.75;
      camera.position.y = pointer.y * 0.45 + 0.15 - s * 0.6;
      camera.lookAt(0, -s * 0.3, 0);

      renderer.render(scene, camera);
    };

    animate();

    return () => {
      cancelAnimationFrame(frameId);
      window.removeEventListener('pointermove', handlePointerMove);
      window.removeEventListener('resize', handleResize);
      innerGeo.dispose();
      innerMat.dispose();
      outerGeo.dispose();
      outerWireGeo.dispose();
      outerWireMat.dispose();
      corePointsMat.dispose();
      netGeo.dispose();
      netMat.dispose();
      lineGeo.dispose();
      lineMat.dispose();
      starGeo.dispose();
      starMat.dispose();
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  return <div ref={mountRef} className="scene3d-canvas" aria-hidden="true" />;
}
