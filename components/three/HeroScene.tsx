"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Line, Points, PointMaterial } from "@react-three/drei";
import type { Group } from "three";
import * as THREE from "three";

function useReducedScene() {
  const [reduced, setReduced] = useState(true);

  useEffect(() => {
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => {
      const small = window.innerWidth < 760;
      const lowPower = navigator.hardwareConcurrency <= 4;
      setReduced(media.matches || small || lowPower);
    };
    update();
    media.addEventListener("change", update);
    window.addEventListener("resize", update);
    return () => {
      media.removeEventListener("change", update);
      window.removeEventListener("resize", update);
    };
  }, []);

  return reduced;
}

function NeuralCore({ reduced }: { reduced: boolean }) {
  const group = useRef<Group>(null);
  const nodes = useMemo(
    () =>
      Array.from({ length: 18 }, (_, index) => {
        const angle = (index / 18) * Math.PI * 2;
        const radius = 1.8 + (index % 4) * 0.18;
        const y = Math.sin(index * 1.7) * 0.95;
        return new THREE.Vector3(Math.cos(angle) * radius, y, Math.sin(angle) * radius);
      }),
    [],
  );
  const particles = useMemo(() => {
    const values = new Float32Array(180);
    for (let index = 0; index < values.length; index += 3) {
      values[index] = (seeded(index) - 0.5) * 6;
      values[index + 1] = (seeded(index + 1) - 0.5) * 4;
      values[index + 2] = (seeded(index + 2) - 0.5) * 6;
    }
    return values;
  }, []);

  useFrame(({ clock }) => {
    if (!group.current || reduced || document.hidden) return;
    group.current.rotation.y = clock.elapsedTime * 0.14;
    group.current.rotation.x = Math.sin(clock.elapsedTime * 0.25) * 0.08;
  });

  return (
    <group ref={group}>
      <mesh>
        <icosahedronGeometry args={[0.72, 3]} />
        <meshStandardMaterial color="#67e8f9" emissive="#0e7490" emissiveIntensity={0.45} roughness={0.24} metalness={0.2} transparent opacity={0.88} />
      </mesh>
      <mesh>
        <sphereGeometry args={[1.04, 32, 32]} />
        <meshBasicMaterial color="#7c3aed" wireframe transparent opacity={0.16} />
      </mesh>
      {nodes.map((node, index) => (
        <mesh key={`${node.x}-${index}`} position={node}>
          <sphereGeometry args={[0.055 + (index % 3) * 0.015, 14, 14]} />
          <meshStandardMaterial color={index % 2 ? "#a78bfa" : "#22d3ee"} emissive={index % 2 ? "#5b21b6" : "#155e75"} emissiveIntensity={0.35} />
        </mesh>
      ))}
      {nodes.map((node, index) => (
        <Line key={`line-${index}`} points={[node, nodes[(index + 5) % nodes.length]]} color={index % 2 ? "#8b5cf6" : "#22d3ee"} transparent opacity={0.24} lineWidth={1} />
      ))}
      <Points positions={particles} stride={3} frustumCulled>
        <PointMaterial transparent color="#a5f3fc" size={0.018} sizeAttenuation depthWrite={false} opacity={0.55} />
      </Points>
    </group>
  );
}

function seeded(value: number) {
  const seed = Math.sin(value * 999) * 10000;
  return seed - Math.floor(seed);
}

export function HeroScene() {
  const reduced = useReducedScene();

  if (reduced) return <HeroSceneFallback />;

  return (
    <div className="hero-scene" aria-hidden="true">
      <Canvas dpr={[1, 1.5]} camera={{ position: [0, 0, 5.4], fov: 45 }} gl={{ antialias: true, powerPreference: "high-performance" }}>
        <ambientLight intensity={0.55} />
        <directionalLight position={[4, 5, 4]} intensity={1.2} />
        <pointLight position={[-3, -2, 3]} color="#8b5cf6" intensity={1.2} />
        <NeuralCore reduced={reduced} />
      </Canvas>
    </div>
  );
}

export function HeroSceneFallback() {
  return (
    <div className="hero-fallback" aria-hidden="true">
      <div className="fallback-orbit fallback-orbit-one" />
      <div className="fallback-orbit fallback-orbit-two" />
      <div className="fallback-core" />
    </div>
  );
}
