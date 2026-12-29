import React, { useMemo, useRef, useState, useEffect } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { useReducedMotion } from 'framer-motion';
import * as THREE from 'three';

function NetworkMesh({ reduced }) {
  const groupRef = useRef(null);

  const { positions, linePositions } = useMemo(() => {
    const pts = [
      new THREE.Vector3(-1.8, 1.0, 0.2),
      new THREE.Vector3(0.0, 1.45, -0.3),
      new THREE.Vector3(1.85, 0.85, 0.1),
      new THREE.Vector3(-1.55, -0.95, -0.2),
      new THREE.Vector3(0.15, -0.15, 0.55),
      new THREE.Vector3(1.65, -1.05, -0.15),
      new THREE.Vector3(-0.35, -1.45, 0.2),
      new THREE.Vector3(0.95, 0.45, -0.55),
    ];

    const edges = [
      [0, 1], [1, 2], [0, 4], [1, 4], [2, 4],
      [3, 4], [4, 5], [3, 6], [6, 5], [1, 7],
      [2, 7], [4, 7], [5, 7],
    ];

    const posArr = new Float32Array(pts.length * 3);
    pts.forEach((p, i) => {
      posArr[i * 3] = p.x;
      posArr[i * 3 + 1] = p.y;
      posArr[i * 3 + 2] = p.z;
    });

    const lineArr = new Float32Array(edges.length * 6);
    edges.forEach(([a, b], i) => {
      lineArr[i * 6] = pts[a].x;
      lineArr[i * 6 + 1] = pts[a].y;
      lineArr[i * 6 + 2] = pts[a].z;
      lineArr[i * 6 + 3] = pts[b].x;
      lineArr[i * 6 + 4] = pts[b].y;
      lineArr[i * 6 + 5] = pts[b].z;
    });

    return { positions: posArr, linePositions: lineArr, nodes: pts };
  }, []);

  useFrame(({ clock }) => {
    if (reduced || !groupRef.current) return;
    const t = clock.getElapsedTime();
    groupRef.current.rotation.y = Math.sin(t * 0.28) * 0.22;
    groupRef.current.rotation.x = Math.cos(t * 0.2) * 0.08;
  });

  const nodeColors = ['#0B2C53', '#58A7E6', '#80C327', '#58A7E6', '#80C327', '#0B2C53', '#58A7E6', '#80C327'];

  return (
    <group ref={groupRef}>
      <lineSegments>
        <bufferGeometry>
          <bufferAttribute
            attach="attributes-position"
            count={linePositions.length / 3}
            array={linePositions}
            itemSize={3}
          />
        </bufferGeometry>
        <lineBasicMaterial color="#58A7E6" transparent opacity={0.35} />
      </lineSegments>

      {Array.from({ length: positions.length / 3 }).map((_, idx) => (
        <mesh
          key={idx}
          position={[positions[idx * 3], positions[idx * 3 + 1], positions[idx * 3 + 2]]}
        >
          <sphereGeometry args={[idx === 4 ? 0.13 : 0.085, 20, 20]} />
          <meshStandardMaterial
            color={nodeColors[idx % nodeColors.length]}
            roughness={0.25}
            metalness={0.1}
          />
        </mesh>
      ))}
    </group>
  );
}

export default function ThreeNetworkCanvas({ className = '' }) {
  const reduceMotion = useReducedMotion();
  const [webglReady, setWebglReady] = useState(false);

  useEffect(() => {
    try {
      const canvas = document.createElement('canvas');
      const gl = canvas.getContext('webgl') || canvas.getContext('experimental-webgl');
      if (gl) setWebglReady(true);
    } catch {
      setWebglReady(false);
    }
  }, []);

  if (!webglReady) {
    return null;
  }

  return (
    <div className={`pointer-events-none ${className}`} aria-hidden="true">
      <Canvas camera={{ position: [0, 0, 4.4], fov: 45 }} dpr={[1, 1.5]}>
        <ambientLight intensity={0.95} />
        <directionalLight position={[4, 4, 5]} intensity={0.8} />
        <NetworkMesh reduced={reduceMotion} />
      </Canvas>
    </div>
  );
}
