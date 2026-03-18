"use client";

import React, { useRef, useMemo } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import * as THREE from 'three';

/* ═══════════════════════════════════════════════
   LEADSPHERE 3D — Futuristic Data Globe
   A rotating wireframe globe with glowing lead 
   data points, connection lines, orbital arcs,
   and an immersive starfield background.
   ═══════════════════════════════════════════════ */

/* ─── Wireframe Globe ─── */
function Globe() {
  const ref = useRef<THREE.Group>(null);

  useFrame((_, dt) => {
    if (ref.current) ref.current.rotation.y += dt * 0.1;
  });

  return (
    <group ref={ref}>
      {/* Primary wireframe */}
      <mesh>
        <sphereGeometry args={[2.2, 32, 32]} />
        <meshBasicMaterial color="#1d4ed8" wireframe transparent opacity={0.15} />
      </mesh>

      {/* Secondary — finer wireframe, rotated */}
      <mesh rotation={[0, Math.PI / 4, Math.PI / 6]}>
        <sphereGeometry args={[2.18, 24, 24]} />
        <meshBasicMaterial color="#3b82f6" wireframe transparent opacity={0.08} />
      </mesh>

      {/* Inner glow core */}
      <mesh>
        <sphereGeometry args={[2.1, 16, 16]} />
        <meshBasicMaterial color="#1e3a8a" transparent opacity={0.04} />
      </mesh>

      {/* Equatorial ring */}
      <mesh rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[2.22, 0.008, 8, 80]} />
        <meshBasicMaterial color="#60a5fa" transparent opacity={0.5} />
      </mesh>

      {/* Tilted latitude rings */}
      {[0.3, -0.3].map((tilt, i) => (
        <mesh key={i} rotation={[Math.PI / 2 + tilt, 0, 0]}>
          <torusGeometry args={[2.22, 0.005, 8, 64]} />
          <meshBasicMaterial color="#3b82f6" transparent opacity={0.2} />
        </mesh>
      ))}
    </group>
  );
}

/* ─── Glowing Data Points on Globe Surface ─── */
function DataPoints() {
  const ref = useRef<THREE.Group>(null);

  const points = useMemo(() => {
    const arr: { pos: [number, number, number]; color: string; size: number }[] = [];
    for (let i = 0; i < 20; i++) {
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(2 * Math.random() - 1);
      const r = 2.22;
      arr.push({
        pos: [
          r * Math.sin(phi) * Math.cos(theta),
          r * Math.sin(phi) * Math.sin(theta),
          r * Math.cos(phi),
        ],
        color: ['#60a5fa', '#a78bfa', '#34d399', '#f472b6'][i % 4],
        size: 0.02 + Math.random() * 0.015,
      });
    }
    return arr;
  }, []);

  useFrame((_, dt) => {
    if (ref.current) ref.current.rotation.y += dt * 0.1;
  });

  return (
    <group ref={ref}>
      {points.map((p, i) => (
        <group key={i} position={p.pos}>
          {/* Core dot */}
          <mesh>
            <sphereGeometry args={[p.size, 6, 6]} />
            <meshBasicMaterial color={p.color} />
          </mesh>
          {/* Glow ring */}
          <mesh>
            <sphereGeometry args={[p.size * 3, 6, 6]} />
            <meshBasicMaterial color={p.color} transparent opacity={0.08} />
          </mesh>
        </group>
      ))}
    </group>
  );
}

/* ─── Connection Lines Between Nearby Data Points ─── */
function ConnectionLines() {
  const ref = useRef<THREE.Group>(null);

  const lineObjects = useMemo(() => {
    const nodePositions: THREE.Vector3[] = [];
    for (let i = 0; i < 20; i++) {
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(2 * Math.random() - 1);
      const r = 2.22;
      nodePositions.push(new THREE.Vector3(
        r * Math.sin(phi) * Math.cos(theta),
        r * Math.sin(phi) * Math.sin(theta),
        r * Math.cos(phi)
      ));
    }

    const objects: THREE.Line[] = [];
    const material = new THREE.LineBasicMaterial({ color: '#3b82f6', transparent: true, opacity: 0.12 });

    for (let i = 0; i < nodePositions.length; i++) {
      for (let j = i + 1; j < nodePositions.length; j++) {
        const dist = nodePositions[i].distanceTo(nodePositions[j]);
        if (dist < 2.5) {
          const mid = new THREE.Vector3()
            .addVectors(nodePositions[i], nodePositions[j])
            .multiplyScalar(0.5)
            .normalize()
            .multiplyScalar(2.6);

          const curve = new THREE.QuadraticBezierCurve3(
            nodePositions[i], mid, nodePositions[j]
          );
          const points = curve.getPoints(16);
          const geom = new THREE.BufferGeometry().setFromPoints(points);
          objects.push(new THREE.Line(geom, material));
        }
      }
    }
    return objects;
  }, []);

  useFrame((_, dt) => {
    if (ref.current) ref.current.rotation.y += dt * 0.1;
  });

  return (
    <group ref={ref}>
      {lineObjects.map((obj, i) => (
        <primitive key={i} object={obj} />
      ))}
    </group>
  );
}

/* ─── Orbital Arcs ─── */
function OrbitalArcs() {
  const r1 = useRef<THREE.Mesh>(null);
  const r2 = useRef<THREE.Mesh>(null);

  useFrame((_, dt) => {
    if (r1.current) r1.current.rotation.z += dt * 0.06;
    if (r2.current) r2.current.rotation.z -= dt * 0.04;
  });

  return (
    <>
      <mesh ref={r1} rotation={[0.6, 0.2, 0]}>
        <torusGeometry args={[3.0, 0.004, 8, 80]} />
        <meshBasicMaterial color="#60a5fa" transparent opacity={0.3} />
      </mesh>
      <mesh ref={r2} rotation={[-0.5, 0.9, 0.15]}>
        <torusGeometry args={[3.3, 0.003, 8, 80]} />
        <meshBasicMaterial color="#8b5cf6" transparent opacity={0.18} />
      </mesh>
    </>
  );
}

/* ─── Starfield Background ─── */
function Starfield() {
  const ref = useRef<THREE.Points>(null);
  const geoRef = useRef<THREE.BufferGeometry>(null);

  const positions = useMemo(() => {
    const count = 600;
    const arr = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      const r = 8 + Math.random() * 15;
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(2 * Math.random() - 1);
      arr[i * 3] = r * Math.sin(phi) * Math.cos(theta);
      arr[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta);
      arr[i * 3 + 2] = r * Math.cos(phi);
    }
    return arr;
  }, []);

  React.useEffect(() => {
    if (geoRef.current) {
      geoRef.current.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    }
  }, [positions]);

  useFrame((_, dt) => {
    if (ref.current) {
      ref.current.rotation.y += dt * 0.005;
    }
  });

  return (
    <points ref={ref}>
      <bufferGeometry ref={geoRef} />
      <pointsMaterial size={0.04} color="#334155" transparent opacity={0.8} sizeAttenuation />
    </points>
  );
}

/* ─── LED Grid Floor ─── */
function LEDGrid() {
  const ref = useRef<THREE.Group>(null);

  useFrame((state) => {
    if (ref.current) {
      // Subtle breathing pulse
      const t = state.clock.getElapsedTime();
      ref.current.children.forEach((child, i) => {
        if (child instanceof THREE.Mesh) {
          const mat = child.material as THREE.MeshBasicMaterial;
          mat.opacity = 0.06 + Math.sin(t * 0.5 + i * 0.3) * 0.03;
        }
      });
    }
  });

  const gridLines = useMemo(() => {
    const lines: { pos: [number, number, number]; rot: [number, number, number]; len: number }[] = [];
    const count = 12;
    const spacing = 1.2;
    const yPos = -3.5;

    // X-axis lines
    for (let i = -count / 2; i <= count / 2; i++) {
      lines.push({
        pos: [0, yPos, i * spacing],
        rot: [0, 0, 0],
        len: count * spacing,
      });
    }
    // Z-axis lines
    for (let i = -count / 2; i <= count / 2; i++) {
      lines.push({
        pos: [i * spacing, yPos, 0],
        rot: [0, Math.PI / 2, 0],
        len: count * spacing,
      });
    }
    return lines;
  }, []);

  return (
    <group ref={ref} rotation={[0.15, 0, 0]}>
      {gridLines.map((line, i) => (
        <mesh key={i} position={line.pos} rotation={line.rot}>
          <planeGeometry args={[line.len, 0.01]} />
          <meshBasicMaterial color="#1d4ed8" transparent opacity={0.06} side={THREE.DoubleSide} />
        </mesh>
      ))}
    </group>
  );
}

/* ─── Floating Particles (close to globe) ─── */
function NearParticles() {
  const ref = useRef<THREE.Points>(null);
  const geoRef = useRef<THREE.BufferGeometry>(null);

  const [positions, colors] = useMemo(() => {
    const count = 400;
    const posArr = new Float32Array(count * 3);
    const colArr = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      const r = 2.8 + Math.random() * 3;
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(2 * Math.random() - 1);
      posArr[i * 3] = r * Math.sin(phi) * Math.cos(theta);
      posArr[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta);
      posArr[i * 3 + 2] = r * Math.cos(phi);

      const t = Math.random();
      colArr[i * 3] = 0.23 + t * 0.3;
      colArr[i * 3 + 1] = 0.33 + t * 0.15;
      colArr[i * 3 + 2] = 0.85 + t * 0.1;
    }
    return [posArr, colArr];
  }, []);

  React.useEffect(() => {
    if (geoRef.current) {
      geoRef.current.setAttribute('position', new THREE.BufferAttribute(positions, 3));
      geoRef.current.setAttribute('color', new THREE.BufferAttribute(colors, 3));
    }
  }, [positions, colors]);

  useFrame((_, dt) => {
    if (ref.current) ref.current.rotation.y += dt * 0.012;
  });

  return (
    <points ref={ref}>
      <bufferGeometry ref={geoRef} />
      <pointsMaterial size={0.02} vertexColors transparent opacity={0.5} sizeAttenuation />
    </points>
  );
}

/* ═══ MAIN EXPORT ═══ */
export default function Globe3D() {
  return (
    <Canvas
      camera={{ position: [0, 0.5, 6], fov: 50 }}
      dpr={1}
      gl={{ antialias: false, alpha: true, powerPreference: 'high-performance' }}
      style={{ background: 'transparent' }}
    >
      {/* Core Globe */}
      <Globe />
      <DataPoints />
      <ConnectionLines />

      {/* Surrounding Effects */}
      <OrbitalArcs />
      <NearParticles />

      {/* Environmental */}
      <Starfield />
      <LEDGrid />
    </Canvas>
  );
}
