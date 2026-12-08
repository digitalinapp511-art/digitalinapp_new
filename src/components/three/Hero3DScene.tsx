"use client";

import { useEffect, useRef, useState } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { Float, OrbitControls, RoundedBox } from "@react-three/drei";
import * as THREE from "three";
import Hero3DFallback from "./Hero3DFallback";

function createLaptopScreenCanvas(): {
  canvas: HTMLCanvasElement;
  draw: (time: number) => void;
} {
  const canvas = document.createElement("canvas");
  canvas.width = 1024;
  canvas.height = 640;
  const ctx = canvas.getContext("2d")!;

  const draw = (time: number) => {
    const bg = ctx.createLinearGradient(0, 0, 1024, 640);
    bg.addColorStop(0, "#190433");
    bg.addColorStop(0.55, "#110429");
    bg.addColorStop(1, "#09041d");
    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, 1024, 640);

    ctx.strokeStyle = "rgba(240, 0, 255, 0.08)";
    ctx.lineWidth = 1;
    for (let x = 0; x < 1024; x += 48) {
      ctx.beginPath();
      ctx.moveTo(x, 0);
      ctx.lineTo(x, 640);
      ctx.stroke();
    }
    for (let y = 0; y < 640; y += 48) {
      ctx.beginPath();
      ctx.moveTo(0, y);
      ctx.lineTo(1024, y);
      ctx.stroke();
    }

    ctx.fillStyle = "rgba(255,255,255,0.06)";
    ctx.fillRect(28, 24, 968, 52);
    ctx.strokeStyle = "rgba(240, 0, 255, 0.42)";
    ctx.strokeRect(28, 24, 968, 52);

    ["#f000ff", "#a855f7", "#4f46e5"].forEach((color, idx) => {
      ctx.fillStyle = color;
      ctx.beginPath();
      ctx.arc(58 + idx * 24, 50, 6, 0, Math.PI * 2);
      ctx.fill();
    });

    ctx.fillStyle = "#ffffff";
    ctx.font = "bold 18px monospace";
    ctx.fillText("DIGITAL IN APP // CORE ENGINE v4.0", 140, 56);

    ctx.fillStyle = "#f5d0fe";
    ctx.font = "bold 15px monospace";
    ctx.fillText("LIVE ● DEHRADUN → GLOBAL", 745, 56);

    ctx.fillStyle = "rgba(15, 6, 36, 0.88)";
    ctx.fillRect(28, 98, 460, 508);
    ctx.strokeStyle = "rgba(240, 0, 255, 0.38)";
    ctx.strokeRect(28, 98, 460, 508);

    const codeLines = [
      { txt: "import { FutureStack } from '@digitalinapp/core';", c: "#f0abfc" },
      { txt: "const studio = FutureStack.init({", c: "#ffffff" },
      { txt: "  hq: 'Dehradun, India',", c: "#f5b731" },
      { txt: "  layers: ['Next.js', 'Three.js', 'AI', 'ERP'],", c: "#d8b4fe" },
      { txt: "  uptimeSLA: 99.98,", c: "#34d399" },
      { txt: "  conversionLift: '+240%',", c: "#f000ff" },
      { txt: "});", c: "#ffffff" },
      { txt: "", c: "#ffffff" },
      { txt: "await studio.deployGlobal({", c: "#f0abfc" },
      { txt: "  webgl: true, edgeSSR: true,", c: "#c4b5fd" },
      { txt: "  aiAgents: 'autonomous',", c: "#f5b731" },
      { txt: "});", c: "#ffffff" },
    ];
    ctx.font = "16px monospace";
    codeLines.forEach((line, idx) => {
      ctx.fillStyle = line.c;
      ctx.fillText(line.txt, 48, 148 + idx * 34);
    });

    if (Math.sin(time * 4) > 0) {
      ctx.fillStyle = "#f000ff";
      ctx.fillRect(48, 560, 110, 4);
    }

    ctx.fillStyle = "rgba(15, 6, 36, 0.88)";
    ctx.fillRect(512, 98, 484, 248);
    ctx.strokeStyle = "rgba(139, 92, 246, 0.45)";
    ctx.strokeRect(512, 98, 484, 248);

    ctx.fillStyle = "#f0abfc";
    ctx.font = "bold 16px monospace";
    ctx.fillText("NEURAL THROUGHPUT & WEB VITALS", 536, 134);

    ctx.beginPath();
    ctx.strokeStyle = "#f000ff";
    ctx.lineWidth = 3;
    for (let x = 0; x <= 436; x += 6) {
      const px = 536 + x;
      const py =
        232 +
        Math.sin(x * 0.032 + time * 3) * 34 +
        Math.cos(x * 0.015 - time * 2) * 18;
      if (x === 0) ctx.moveTo(px, py);
      else ctx.lineTo(px, py);
    }
    ctx.stroke();

    ctx.beginPath();
    ctx.strokeStyle = "#818cf8";
    ctx.lineWidth = 2;
    for (let x = 0; x <= 436; x += 6) {
      const px = 536 + x;
      const py =
        245 +
        Math.cos(x * 0.028 + time * 2.2) * 24 +
        Math.sin(x * 0.02 - time * 1.4) * 14;
      if (x === 0) ctx.moveTo(px, py);
      else ctx.lineTo(px, py);
    }
    ctx.stroke();

    const cards = [
      { label: "PROJECTS", val: "150+", color: "#f000ff", x: 512 },
      { label: "CONVERSION", val: "99/100", color: "#a855f7", x: 760 },
    ];
    cards.forEach((card) => {
      ctx.fillStyle = "rgba(18, 13, 44, 0.9)";
      ctx.fillRect(card.x, 368, 236, 238);
      ctx.strokeStyle = card.color;
      ctx.lineWidth = 1.5;
      ctx.strokeRect(card.x, 368, 236, 238);

      ctx.fillStyle = "#94a3b8";
      ctx.font = "bold 14px monospace";
      ctx.fillText(card.label, card.x + 24, 412);

      ctx.fillStyle = card.color;
      ctx.font = "bold 46px sans-serif";
      ctx.fillText(card.val, card.x + 24, 480);

      ctx.fillStyle = "rgba(255,255,255,0.08)";
      ctx.fillRect(card.x + 24, 535, 188, 12);
      const w = 135 + Math.sin(time * 2 + card.x) * 35;
      ctx.fillStyle = card.color;
      ctx.fillRect(card.x + 24, 535, w, 12);
    });
  };

  draw(0);
  return { canvas, draw };
}

function createPhoneScreenCanvas(): {
  canvas: HTMLCanvasElement;
  draw: (time: number) => void;
} {
  const canvas = document.createElement("canvas");
  canvas.width = 512;
  canvas.height = 1024;
  const ctx = canvas.getContext("2d")!;

  const draw = (time: number) => {
    const bg = ctx.createLinearGradient(0, 0, 512, 1024);
    bg.addColorStop(0, "#f000ff");
    bg.addColorStop(0.35, "#3b0764");
    bg.addColorStop(1, "#0d0424");
    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, 512, 1024);

    ctx.fillStyle = "#05020d";
    ctx.beginPath();
    ctx.roundRect(176, 24, 160, 34, 18);
    ctx.fill();

    ctx.fillStyle = "#ffffff";
    ctx.font = "bold 22px sans-serif";
    ctx.fillText("DIGITAL IN APP", 44, 114);
    ctx.fillStyle = "#f5d0fe";
    ctx.font = "16px monospace";
    ctx.fillText("MOBILE OS // AI READY", 44, 144);

    const cx = 256;
    const cy = 328;
    const radius = 108;
    ctx.strokeStyle = "rgba(255,255,255,0.14)";
    ctx.lineWidth = 18;
    ctx.beginPath();
    ctx.arc(cx, cy, radius, 0, Math.PI * 2);
    ctx.stroke();

    const sweep = Math.PI * 1.45 + Math.sin(time * 1.5) * 0.25;
    const grad = ctx.createLinearGradient(120, 220, 390, 440);
    grad.addColorStop(0, "#f000ff");
    grad.addColorStop(1, "#6366f1");
    ctx.strokeStyle = grad;
    ctx.lineCap = "round";
    ctx.beginPath();
    ctx.arc(cx, cy, radius, -Math.PI / 2, -Math.PI / 2 + sweep);
    ctx.stroke();

    ctx.fillStyle = "#ffffff";
    ctx.font = "bold 46px sans-serif";
    ctx.textAlign = "center";
    ctx.fillText("99.9%", cx, cy + 12);
    ctx.fillStyle = "#f0abfc";
    ctx.font = "bold 15px monospace";
    ctx.fillText("SYSTEM HEALTH", cx, cy + 44);
    ctx.textAlign = "left";

    const modules = [
      { title: "Balaji Bhajan Digital", metric: "Live • Play Store", color: "#f000ff", y: 500 },
      { title: "Mantra Jyotish Live", metric: "24×7 Consult", color: "#a855f7", y: 650 },
      { title: "AI & ERP Growth", metric: "150+ Projects", color: "#818cf8", y: 800 },
    ];
    modules.forEach((m) => {
      ctx.fillStyle = "rgba(255,255,255,0.08)";
      ctx.beginPath();
      ctx.roundRect(38, m.y, 436, 120, 22);
      ctx.fill();
      ctx.strokeStyle = m.color;
      ctx.lineWidth = 2;
      ctx.stroke();

      ctx.fillStyle = "#f8fafc";
      ctx.font = "bold 24px sans-serif";
      ctx.fillText(m.title, 66, m.y + 52);

      ctx.fillStyle = m.color;
      ctx.font = "bold 19px monospace";
      ctx.fillText(m.metric, 66, m.y + 90);
    });
  };

  draw(0);
  return { canvas, draw };
}

function LaptopModel() {
  const groupRef = useRef<THREE.Group>(null);
  const [screenTex, setScreenTex] = useState<THREE.CanvasTexture | null>(null);
  const texRef = useRef<THREE.CanvasTexture | null>(null);
  const drawRef = useRef<((time: number) => void) | null>(null);

  useEffect(() => {
    const { canvas, draw } = createLaptopScreenCanvas();
    const tex = new THREE.CanvasTexture(canvas);
    tex.colorSpace = THREE.SRGBColorSpace;
    tex.needsUpdate = true;
    texRef.current = tex;
    drawRef.current = draw;
    const raf = requestAnimationFrame(() => setScreenTex(tex));
    return () => {
      cancelAnimationFrame(raf);
      tex.dispose();
      texRef.current = null;
    };
  }, []);

  const accumulator = useRef(0);
  useFrame((state, delta) => {
    accumulator.current += delta;
    if (accumulator.current >= 0.05) {
      accumulator.current = 0;
      if (drawRef.current && texRef.current) {
        drawRef.current(state.clock.elapsedTime);
        texRef.current.needsUpdate = true;
      }
    }
    if (groupRef.current) {
      groupRef.current.rotation.y =
        -0.28 + Math.sin(state.clock.elapsedTime * 0.55) * 0.08;
    }
  });

  const keyRows = [-0.52, -0.34, -0.16, 0.02];

  return (
    <Float speed={1.8} rotationIntensity={0.22} floatIntensity={0.45}>
      <group ref={groupRef} position={[-0.45, -0.22, 0]} rotation={[0.1, -0.28, 0.02]}>
        <RoundedBox args={[3.4, 0.12, 2.25]} radius={0.05} smoothness={4} position={[0, 0, 0]}>
          <meshStandardMaterial color="#1a0d38" metalness={0.65} roughness={0.28} />
        </RoundedBox>

        <mesh position={[0, 0.01, 1.125]}>
          <boxGeometry args={[1.1, 0.025, 0.02]} />
          <meshStandardMaterial
            color="#f000ff"
            emissive="#f000ff"
            emissiveIntensity={0.8}
            metalness={0.7}
            roughness={0.2}
          />
        </mesh>

        <mesh position={[0, 0.062, -0.2]} rotation={[-Math.PI / 2, 0, 0]}>
          <planeGeometry args={[2.95, 1.08]} />
          <meshStandardMaterial color="#090418" roughness={0.6} metalness={0.3} />
        </mesh>

        {keyRows.map((z, idx) => (
          <mesh key={idx} position={[0, 0.068, z]}>
            <boxGeometry args={[2.76, 0.014, 0.11]} />
            <meshStandardMaterial
              color="#1b1838"
              emissive={idx % 2 === 0 ? "#f000ff" : "#7c3aed"}
              emissiveIntensity={0.55}
              roughness={0.4}
            />
          </mesh>
        ))}

        <RoundedBox args={[1.08, 0.015, 0.64]} radius={0.01} position={[0, 0.064, 0.68]}>
          <meshStandardMaterial
            color="#1a0f3c"
            metalness={0.65}
            roughness={0.2}
            emissive="#a855f7"
            emissiveIntensity={0.14}
          />
        </RoundedBox>

        <group position={[0, 0.06, -1.06]} rotation={[-0.24, 0, 0]}>
          <mesh position={[0, 0, 0]} rotation={[0, 0, Math.PI / 2]}>
            <cylinderGeometry args={[0.045, 0.045, 2.3, 20]} />
            <meshStandardMaterial color="#f5b731" metalness={0.8} roughness={0.25} />
          </mesh>

          <RoundedBox args={[3.4, 2.16, 0.08]} radius={0.045} smoothness={4} position={[0, 1.08, 0]}>
            <meshStandardMaterial color="#180b36" metalness={0.7} roughness={0.25} />
          </RoundedBox>

          {screenTex ? (
            <mesh position={[0, 1.08, 0.045]}>
              <planeGeometry args={[3.16, 1.96]} />
              <meshBasicMaterial map={screenTex} toneMapped={false} />
            </mesh>
          ) : (
            <mesh position={[0, 1.08, 0.045]}>
              <planeGeometry args={[3.16, 1.96]} />
              <meshBasicMaterial color="#190433" />
            </mesh>
          )}
        </group>
      </group>
    </Float>
  );
}

function SmartphoneModel() {
  const phoneRef = useRef<THREE.Group>(null);
  const [phoneTex, setPhoneTex] = useState<THREE.CanvasTexture | null>(null);
  const texRef = useRef<THREE.CanvasTexture | null>(null);
  const drawRef = useRef<((time: number) => void) | null>(null);

  useEffect(() => {
    const { canvas, draw } = createPhoneScreenCanvas();
    const tex = new THREE.CanvasTexture(canvas);
    tex.colorSpace = THREE.SRGBColorSpace;
    tex.needsUpdate = true;
    texRef.current = tex;
    drawRef.current = draw;
    const raf = requestAnimationFrame(() => setPhoneTex(tex));
    return () => {
      cancelAnimationFrame(raf);
      tex.dispose();
      texRef.current = null;
    };
  }, []);

  const accumulator = useRef(0);
  useFrame((state, delta) => {
    accumulator.current += delta;
    if (accumulator.current >= 0.06) {
      accumulator.current = 0;
      if (drawRef.current && texRef.current) {
        drawRef.current(state.clock.elapsedTime);
        texRef.current.needsUpdate = true;
      }
    }
    if (phoneRef.current) {
      phoneRef.current.rotation.y =
        -0.46 + Math.cos(state.clock.elapsedTime * 0.7) * 0.14;
      phoneRef.current.rotation.z =
        0.08 + Math.sin(state.clock.elapsedTime * 0.6) * 0.04;
    }
  });

  return (
    <Float speed={2.2} rotationIntensity={0.35} floatIntensity={0.6}>
      <group ref={phoneRef} position={[2.02, 0.36, 0.85]}>
        <RoundedBox args={[1.04, 2.08, 0.11]} radius={0.11} smoothness={4}>
          <meshStandardMaterial color="#f000ff" metalness={0.75} roughness={0.25} />
        </RoundedBox>

        <RoundedBox args={[0.98, 2.02, 0.115]} radius={0.1} smoothness={4}>
          <meshStandardMaterial color="#0f0624" metalness={0.65} roughness={0.25} />
        </RoundedBox>

        {phoneTex ? (
          <mesh position={[0, 0, 0.061]}>
            <planeGeometry args={[0.9, 1.92]} />
            <meshBasicMaterial map={phoneTex} toneMapped={false} />
          </mesh>
        ) : (
          <mesh position={[0, 0, 0.061]}>
            <planeGeometry args={[0.9, 1.92]} />
            <meshBasicMaterial color="#3b0764" />
          </mesh>
        )}
      </group>
    </Float>
  );
}

const PARTICLE_POSITIONS: Float32Array = (() => {
  const count = 240;
  const arr = new Float32Array(count * 3);
  for (let i = 0; i < count; i++) {
    const seed = i * 12.9898;
    const fx = (Math.sin(seed) * 43758.5453) % 1;
    const fy = (Math.sin(seed * 1.37) * 28411.1923) % 1;
    const fz = (Math.sin(seed * 2.13) * 19381.7711) % 1;
    arr[i * 3] = (Math.abs(fx) - 0.5) * 13;
    arr[i * 3 + 1] = (Math.abs(fy) - 0.5) * 7.5;
    arr[i * 3 + 2] = (Math.abs(fz) - 0.5) * 9 - 1.5;
  }
  return arr;
})();

function TechElements() {
  const ring1Ref = useRef<THREE.Mesh>(null);
  const ring2Ref = useRef<THREE.Mesh>(null);
  const nodesRef = useRef<THREE.Group>(null);
  const particlesRef = useRef<THREE.Points>(null);

  useFrame((state) => {
    const t = state.clock.elapsedTime;
    if (ring1Ref.current) {
      ring1Ref.current.rotation.z = t * 0.22;
      ring1Ref.current.rotation.x = 1.15 + Math.sin(t * 0.4) * 0.08;
    }
    if (ring2Ref.current) {
      ring2Ref.current.rotation.z = -t * 0.16;
      ring2Ref.current.rotation.y = 0.65 + Math.cos(t * 0.35) * 0.1;
    }
    if (nodesRef.current) {
      nodesRef.current.rotation.y = t * 0.14;
    }
    if (particlesRef.current) {
      particlesRef.current.rotation.y = t * 0.025;
    }
  });

  return (
    <>
      <mesh ref={ring1Ref} position={[0.2, 0.35, -0.3]}>
        <torusGeometry args={[3.25, 0.018, 16, 120]} />
        <meshBasicMaterial color="#f000ff" transparent opacity={0.75} />
      </mesh>

      <mesh ref={ring2Ref} position={[0.2, 0.35, -0.3]} rotation={[0.8, 0.5, 0]}>
        <torusGeometry args={[2.72, 0.014, 16, 100]} />
        <meshBasicMaterial color="#818cf8" transparent opacity={0.7} />
      </mesh>

      <group ref={nodesRef}>
        <Float speed={2.4} floatIntensity={0.5} position={[-2.65, 1.35, -0.6]}>
          <mesh>
            <icosahedronGeometry args={[0.32, 0]} />
            <meshBasicMaterial color="#f000ff" wireframe />
          </mesh>
        </Float>

        <Float speed={1.9} floatIntensity={0.6} position={[2.8, -1.05, -0.8]}>
          <mesh>
            <octahedronGeometry args={[0.28, 0]} />
            <meshBasicMaterial color="#a855f7" wireframe />
          </mesh>
        </Float>

        <Float speed={2.1} floatIntensity={0.55} position={[-2.2, -1.15, 0.7]}>
          <mesh>
            <dodecahedronGeometry args={[0.22, 0]} />
            <meshStandardMaterial
              color="#f5b731"
              emissive="#f5b731"
              emissiveIntensity={0.65}
              metalness={0.5}
              roughness={0.25}
            />
          </mesh>
        </Float>
      </group>

      <points ref={particlesRef}>
        <bufferGeometry>
          <bufferAttribute
            attach="attributes-position"
            args={[PARTICLE_POSITIONS, 3]}
          />
        </bufferGeometry>
        <pointsMaterial
          size={0.046}
          color="#f0abfc"
          transparent
          opacity={0.78}
          sizeAttenuation
        />
      </points>

      <gridHelper
        args={[22, 24, "#a855f7", "#230c4e"]}
        position={[0, -2.05, -1]}
      />
    </>
  );
}

function InteractiveLighting() {
  const magentaLightRef = useRef<THREE.PointLight>(null);
  const indigoLightRef = useRef<THREE.PointLight>(null);
  const { pointer } = useThree();

  useFrame(() => {
    if (magentaLightRef.current) {
      magentaLightRef.current.position.x = THREE.MathUtils.lerp(
        magentaLightRef.current.position.x,
        pointer.x * 5.2,
        0.06
      );
      magentaLightRef.current.position.y = THREE.MathUtils.lerp(
        magentaLightRef.current.position.y,
        pointer.y * 3.5 + 1.2,
        0.06
      );
    }
    if (indigoLightRef.current) {
      indigoLightRef.current.position.x = THREE.MathUtils.lerp(
        indigoLightRef.current.position.x,
        -pointer.x * 4.2 + 2.5,
        0.05
      );
      indigoLightRef.current.position.y = THREE.MathUtils.lerp(
        indigoLightRef.current.position.y,
        -pointer.y * 2.5 - 0.4,
        0.05
      );
    }
  });

  return (
    <>
      <ambientLight intensity={0.75} color="#4c1d95" />
      <hemisphereLight args={["#f000ff", "#090418", 1.1]} />
      <directionalLight position={[4, 6, 5]} intensity={1.5} color="#ffffff" />
      <directionalLight position={[-5, 3, -3]} intensity={1.1} color="#e879f9" />
      <pointLight
        ref={magentaLightRef}
        position={[-2.5, 2.2, 4]}
        intensity={22}
        distance={14}
        color="#f000ff"
      />
      <pointLight
        ref={indigoLightRef}
        position={[3, -0.5, 3.6]}
        intensity={18}
        distance={12}
        color="#6366f1"
      />
    </>
  );
}

export default function Hero3DScene() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [isVisible, setIsVisible] = useState(true);
  const [contextLost, setContextLost] = useState(false);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => setIsVisible(entry.isIntersecting),
      { threshold: 0.02 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  if (contextLost) {
    return (
      <Hero3DFallback
        label="3D Preview Ready"
        onRetry={() => setContextLost(false)}
      />
    );
  }

  return (
    <div ref={containerRef} className="relative h-full w-full select-none">
      <Canvas
        dpr={[1, 1.5]}
        frameloop={isVisible ? "always" : "never"}
        camera={{ position: [0.3, 0.7, 6.2], fov: 42 }}
        gl={{ antialias: true, alpha: true, powerPreference: "default" }}
        onCreated={({ gl }) => {
          gl.domElement.addEventListener("webglcontextlost", (e) => {
            e.preventDefault();
            setContextLost(true);
          });
        }}
      >
        <InteractiveLighting />
        <LaptopModel />
        <SmartphoneModel />
        <TechElements />

        <OrbitControls
          enableZoom={false}
          enablePan={false}
          maxPolarAngle={Math.PI / 1.85}
          minPolarAngle={Math.PI / 3.2}
          minAzimuthAngle={-0.65}
          maxAzimuthAngle={0.65}
          rotateSpeed={0.55}
        />
      </Canvas>
    </div>
  );
}
