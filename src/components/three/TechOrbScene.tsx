"use client";

import { useEffect, useRef, useState } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Float, OrbitControls } from "@react-three/drei";
import * as THREE from "three";

function NeuralCore({ variant }: { variant: "ai" | "tech" | "erp" }) {
  const outerRef = useRef<THREE.Mesh>(null);
  const innerRef = useRef<THREE.Mesh>(null);
  const ringRef = useRef<THREE.Mesh>(null);

  const primary =
    variant === "ai" ? "#f000ff" : variant === "erp" ? "#8b5cf6" : "#e879f9";
  const secondary = variant === "erp" ? "#f5b731" : "#6366f1";

  useFrame((state) => {
    const t = state.clock.elapsedTime;
    if (outerRef.current) {
      outerRef.current.rotation.y = t * 0.25;
      outerRef.current.rotation.x = Math.sin(t * 0.35) * 0.25;
    }
    if (innerRef.current) {
      innerRef.current.rotation.y = -t * 0.4;
      innerRef.current.rotation.z = t * 0.22;
    }
    if (ringRef.current) {
      ringRef.current.rotation.z = t * 0.35;
    }
  });

  return (
    <Float speed={1.8} floatIntensity={0.45} rotationIntensity={0.2}>
      <group>
        <mesh ref={outerRef}>
          <icosahedronGeometry args={[1.45, 1]} />
          <meshStandardMaterial
            color={primary}
            emissive={primary}
            emissiveIntensity={0.65}
            wireframe
          />
        </mesh>

        <mesh ref={innerRef}>
          <octahedronGeometry args={[0.85, 0]} />
          <meshStandardMaterial
            color={secondary}
            emissive={secondary}
            emissiveIntensity={0.7}
            metalness={0.85}
            roughness={0.18}
          />
        </mesh>

        <mesh ref={ringRef} rotation={[1.2, 0.3, 0]}>
          <torusGeometry args={[1.95, 0.022, 16, 100]} />
          <meshStandardMaterial
            color={secondary}
            emissive={secondary}
            emissiveIntensity={1.1}
          />
        </mesh>
      </group>
    </Float>
  );
}

export default function TechOrbScene({
  variant = "tech",
}: {
  variant?: "ai" | "tech" | "erp";
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([entry]) => setVisible(entry.isIntersecting),
      { threshold: 0.01, rootMargin: "250px" }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  return (
    <div ref={ref} className="h-full w-full">
      {visible ? (
        <Canvas
          dpr={[1, 1.5]}
          frameloop="always"
          camera={{ position: [0, 0, 5.2], fov: 42 }}
          gl={{ antialias: true, alpha: true }}
        >
          <ambientLight intensity={0.75} color="#3b0764" />
          <pointLight position={[3, 3, 4]} intensity={16} color="#f000ff" />
          <pointLight position={[-3, -2, 3]} intensity={14} color="#6366f1" />
          <NeuralCore variant={variant} />
          <OrbitControls enableZoom={false} enablePan={false} rotateSpeed={0.5} />
        </Canvas>
      ) : (
        <div className="flex h-full w-full items-center justify-center rounded-3xl bg-[#0e0424]/40" />
      )}
    </div>
  );
}
