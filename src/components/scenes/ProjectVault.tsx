"use client";

import { useRef, useState } from "react";
import { useFrame, useThree } from "@react-three/fiber";
import { Html } from "@react-three/drei";
import * as THREE from "three";
import { synthAudio } from "@/utils/synthAudio";
import { Cpu, Terminal, Laptop, ShieldCheck, ExternalLink, X } from "lucide-react";

// SUB-COMPONENTS FOR PROJECTS

// 1. AI Chatbot (Spinning brain/torus core)
function AIBrain() {
  const meshRef = useRef<THREE.Group>(null);
  useFrame((state) => {
    const t = state.clock.getElapsedTime();
    if (meshRef.current) {
      meshRef.current.rotation.y = t * 0.4;
      meshRef.current.rotation.x = t * 0.25;
      const scale = 1.0 + Math.sin(t * 3.0) * 0.08;
      meshRef.current.scale.set(scale, scale, scale);
    }
  });

  return (
    <group ref={meshRef}>
      <mesh>
        <sphereGeometry args={[0.35, 16, 16]} />
        <meshBasicMaterial color="#00f0ff" wireframe />
      </mesh>
      <mesh>
        <torusGeometry args={[0.55, 0.04, 8, 32]} />
        <meshBasicMaterial color="#bd00ff" transparent opacity={0.6} />
      </mesh>
      <mesh rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[0.55, 0.02, 8, 32]} />
        <meshBasicMaterial color="#00f0ff" transparent opacity={0.4} />
      </mesh>
    </group>
  );
}

// 2. Wumpus Hunter Grid (Mini grid cave)
function WumpusGrid() {
  const meshRef = useRef<THREE.Group>(null);
  useFrame((state) => {
    if (meshRef.current) {
      meshRef.current.rotation.y = state.clock.getElapsedTime() * 0.25;
    }
  });

  return (
    <group ref={meshRef}>
      {/* Grid floor */}
      <gridHelper args={[1.2, 4, "#ff0055", "#121225"]} rotation={[0, 0, 0]} />
      {/* Player beacon */}
      <mesh position={[-0.3, 0.15, -0.3]}>
        <boxGeometry args={[0.1, 0.3, 0.1]} />
        <meshBasicMaterial color="#39ff14" />
      </mesh>
      {/* Wumpus hazard */}
      <mesh position={[0.3, 0.2, 0.3]}>
        <octahedronGeometry args={[0.15]} />
        <meshBasicMaterial color="#ff0055" />
      </mesh>
      {/* Pit alarm */}
      <mesh position={[-0.3, 0.01, 0.3]} rotation={[-Math.PI / 2, 0, 0]}>
        <ringGeometry args={[0.15, 0.18, 8]} />
        <meshBasicMaterial color="#ffaa00" />
      </mesh>
    </group>
  );
}

// 3. Floating Web Panels (Assembling panels)
function WebPanels() {
  const p1 = useRef<THREE.Mesh>(null);
  const p2 = useRef<THREE.Mesh>(null);
  const p3 = useRef<THREE.Mesh>(null);

  useFrame((state) => {
    const t = state.clock.getElapsedTime();
    if (p1.current) p1.current.position.y = Math.sin(t * 1.5) * 0.1 + 0.15;
    if (p2.current) p2.current.position.y = Math.cos(t * 1.2) * 0.08;
    if (p3.current) p3.current.position.z = Math.sin(t * 1.8) * 0.05 - 0.2;
  });

  return (
    <group rotation={[0.2, -0.4, 0]}>
      {/* Central Screen Panel */}
      <mesh ref={p2} position={[0, 0, 0]}>
        <planeGeometry args={[0.9, 0.6]} />
        <meshBasicMaterial color="#00f0ff" wireframe side={THREE.DoubleSide} />
      </mesh>
      {/* Floating Header panel */}
      <mesh ref={p1} position={[0, 0.4, 0.05]}>
        <planeGeometry args={[0.9, 0.15]} />
        <meshBasicMaterial color="#bd00ff" transparent opacity={0.7} side={THREE.DoubleSide} />
      </mesh>
      {/* Floating Background card */}
      <mesh ref={p3} position={[0.15, -0.2, -0.2]}>
        <planeGeometry args={[0.7, 0.4]} />
        <meshBasicMaterial color="#ff0055" transparent opacity={0.3} side={THREE.DoubleSide} />
      </mesh>
    </group>
  );
}

// 4. Cursor Tracking Robot Droid
function CursorRobot() {
  const robotRef = useRef<THREE.Group>(null);
  const headRef = useRef<THREE.Group>(null);

  useFrame((state) => {
    const time = state.clock.getElapsedTime();
    // Rotate head to track mouse coordinate
    const pointerX = state.pointer.x;
    const pointerY = state.pointer.y;

    if (headRef.current) {
      headRef.current.rotation.y = THREE.MathUtils.lerp(headRef.current.rotation.y, pointerX * 1.2, 0.1);
      headRef.current.rotation.x = THREE.MathUtils.lerp(headRef.current.rotation.x, -pointerY * 0.6, 0.1);
    }

    if (robotRef.current) {
      // Bob up and down slightly
      robotRef.current.position.y = Math.sin(time * 2.5) * 0.05;
      robotRef.current.rotation.y = time * 0.1;
    }
  });

  return (
    <group ref={robotRef}>
      {/* Chassis Body */}
      <mesh position={[0, 0.1, 0]}>
        <cylinderGeometry args={[0.3, 0.35, 0.4, 12]} />
        <meshBasicMaterial color="#121225" wireframe />
      </mesh>
      
      {/* Droid Sensor Head */}
      <group ref={headRef} position={[0, 0.4, 0]}>
        {/* Head Shell */}
        <mesh>
          <sphereGeometry args={[0.24, 12, 12, 0, Math.PI * 2, 0, Math.PI / 2]} />
          <meshBasicMaterial color="#00f0ff" wireframe />
        </mesh>
        
        {/* Glow Camera Eye */}
        <mesh position={[0, 0.1, 0.2]}>
          <sphereGeometry args={[0.06, 8, 8]} />
          <meshBasicMaterial color="#39ff14" />
        </mesh>

        {/* Ultrasonic Waves Ring (Simulated sensor) */}
        <mesh position={[0, 0.1, 0.35]} rotation={[Math.PI / 2, 0, 0]}>
          <ringGeometry args={[0.08, 0.12, 16]} />
          <meshBasicMaterial color="#39ff14" transparent opacity={0.4} />
        </mesh>
      </group>

      {/* Wheels Base */}
      <mesh position={[0, -0.15, 0]} rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[0.28, 0.05, 8, 24]} />
        <meshBasicMaterial color="#bd00ff" />
      </mesh>
    </group>
  );
}


// MAIN COMPONENT

interface ProjectData {
  id: number;
  title: string;
  icon: React.ReactNode;
  desc: string;
  features: string[];
  tech: string[];
  achievement?: string;
  link?: string;
}

const PROJECTS: ProjectData[] = [
  {
    id: 1,
    title: "AI Chatbot Engine",
    icon: <Cpu className="w-5 h-5 text-cyber-cyan" />,
    desc: "A highly responsive AI Chatbot integrating advanced Large Language Models for cognitive reasoning.",
    features: [
      "API-powered chatbot integration",
      "Real-time dynamic streaming text responses",
      "Flexible external API connection frameworks"
    ],
    tech: ["Python", "OpenAI API", "React", "WebSockets"],
    link: "https://github.com/samjoyson"
  },
  {
    id: 2,
    title: "Wumpus Hunter Game",
    icon: <Terminal className="w-5 h-5 text-cyber-magenta" />,
    desc: "An intelligent CLI/GUI adventure simulation demonstrating advanced algorithmic cave crawling and state-tree search maps.",
    features: [
      "3D cave coordinate layout algorithm",
      "Interactive threat scanner (wind breeze, smelly pit, roaring wumpus)",
      "Showcases object-oriented design and search game mechanics"
    ],
    tech: ["Java", "OOP", "Swing UI", "Graph Algorithms"],
    link: "https://github.com/samjoyson"
  },
  {
    id: 3,
    title: "Classified Portfolio Hub",
    icon: <Laptop className="w-5 h-5 text-cyber-green" />,
    desc: "This website! An immersive 3D command deck demonstrating WebGL hardware acceleration, shaders, and micro-audios.",
    features: [
      "Custom WebGL GLSL shaders",
      "Synchronous camera spline coordinate fly-throughs",
      "Zero-asset synthesizer soundtrack mechanics"
    ],
    tech: ["Next.js", "React Three Fiber", "GSAP", "GLSL Shaders"],
    link: "https://github.com/samjoyson"
  },
  {
    id: 4,
    title: "Human Following Robot",
    icon: <ShieldCheck className="w-5 h-5 text-cyber-purple" />,
    desc: "An automated autonomous physical rover configured with sensors to track, process, and follow visual obstacles.",
    features: [
      "Arduino microcontroller firmware controller",
      "Ultrasonic visual obstacle distance scanning",
      "Motorized chassis navigation loops"
    ],
    achievement: "🏆 2nd Prize – Science Fest",
    tech: ["Arduino C++", "Hardware Sensors", "Embedded Loops", "DC Motors"],
    link: "https://github.com/samjoyson"
  }
];

export default function ProjectVault({ position }: { position: [number, number, number] }) {
  const [selectedProject, setSelectedProject] = useState<ProjectData | null>(null);
  const [hoveredPod, setHoveredPod] = useState<number | null>(null);

  const handleOpenVault = (project: ProjectData) => {
    setSelectedProject(project);
    synthAudio.playAccessGranted();
  };

  const handleCloseVault = () => {
    setSelectedProject(null);
    synthAudio.playClick();
  };

  return (
    <group position={position}>
      {/* Pod 1: AI Chatbot */}
      <group position={[-4.5, 0, 0]}>
        <AIBrain />
        <mesh
          position={[0, -0.6, 0]}
          onPointerOver={() => { setHoveredPod(1); synthAudio.playClick(); }}
          onPointerOut={() => setHoveredPod(null)}
          onClick={() => handleOpenVault(PROJECTS[0])}
        >
          <cylinderGeometry args={[0.8, 0.9, 0.2, 16]} />
          <meshBasicMaterial color={hoveredPod === 1 ? "#00f0ff" : "#121225"} wireframe />
        </mesh>
      </group>

      {/* Pod 2: Wumpus Hunter */}
      <group position={[-1.5, 0, 0]}>
        <WumpusGrid />
        <mesh
          position={[0, -0.6, 0]}
          onPointerOver={() => { setHoveredPod(2); synthAudio.playClick(); }}
          onPointerOut={() => setHoveredPod(null)}
          onClick={() => handleOpenVault(PROJECTS[1])}
        >
          <cylinderGeometry args={[0.8, 0.9, 0.2, 16]} />
          <meshBasicMaterial color={hoveredPod === 2 ? "#ff0055" : "#121225"} wireframe />
        </mesh>
      </group>

      {/* Pod 3: Web Portfolio */}
      <group position={[1.5, 0, 0]}>
        <WebPanels />
        <mesh
          position={[0, -0.6, 0]}
          onPointerOver={() => { setHoveredPod(3); synthAudio.playClick(); }}
          onPointerOut={() => setHoveredPod(null)}
          onClick={() => handleOpenVault(PROJECTS[2])}
        >
          <cylinderGeometry args={[0.8, 0.9, 0.2, 16]} />
          <meshBasicMaterial color={hoveredPod === 3 ? "#39ff14" : "#121225"} wireframe />
        </mesh>
      </group>

      {/* Pod 4: Human Following Robot */}
      <group position={[4.5, 0.1, 0]}>
        <CursorRobot />
        <mesh
          position={[0, -0.6, 0]}
          onPointerOver={() => { setHoveredPod(4); synthAudio.playClick(); }}
          onPointerOut={() => setHoveredPod(null)}
          onClick={() => handleOpenVault(PROJECTS[3])}
        >
          <cylinderGeometry args={[0.8, 0.9, 0.2, 16]} />
          <meshBasicMaterial color={hoveredPod === 4 ? "#bd00ff" : "#121225"} wireframe />
        </mesh>
      </group>

      {/* Vault Info overlay projected as HTML */}
      {selectedProject && (
        <Html position={[0, 1.8, 0]} center className="pointer-events-none z-50">
          <div className="w-[360px] p-5 border border-cyber-cyan/40 rounded-lg bg-[#030308]/95 text-white font-mono text-xs space-y-4 shadow-[0_0_20px_rgba(0,240,255,0.15)] relative pointer-events-auto">
            {/* Close button */}
            <button
              onClick={handleCloseVault}
              className="absolute top-3 right-3 text-gray-400 hover:text-cyber-magenta transition-colors cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>

            {/* Header */}
            <div className="flex items-center gap-2 border-b border-white/10 pb-2">
              {selectedProject.icon}
              <h3 className="font-orbitron font-bold text-cyber-cyan uppercase tracking-widest text-sm">
                {selectedProject.title}
              </h3>
            </div>

            {/* Description */}
            <p className="text-[11px] leading-relaxed text-gray-300">
              {selectedProject.desc}
            </p>

            {/* Achievement Badge */}
            {selectedProject.achievement && (
              <div className="p-2 border border-cyber-green/30 bg-cyber-green/5 text-cyber-green text-[10px] rounded uppercase tracking-wider font-semibold text-center animate-pulse">
                {selectedProject.achievement}
              </div>
            )}

            {/* Features Checklist */}
            <div className="space-y-1">
              <div className="text-[10px] text-cyber-purple uppercase tracking-wider font-semibold">
                Feature Log Protocols:
              </div>
              <ul className="list-inside list-disc text-[10px] text-gray-400 space-y-1">
                {selectedProject.features.map((feat, idx) => (
                  <li key={idx}>{feat}</li>
                ))}
              </ul>
            </div>

            {/* Tech tag list */}
            <div className="flex flex-wrap gap-1.5 pt-1">
              {selectedProject.tech.map((t, idx) => (
                <span key={idx} className="px-2 py-0.5 border border-white/15 rounded bg-white/5 text-[9px] text-gray-300 font-semibold">
                  {t}
                </span>
              ))}
            </div>

            {/* External link */}
            {selectedProject.link && (
              <a
                href={selectedProject.link}
                target="_blank"
                rel="noreferrer"
                className="w-full flex items-center justify-center gap-1.5 py-2 mt-2 border border-cyber-cyan bg-cyber-cyan/10 text-cyber-cyan hover:bg-cyber-cyan hover:text-black font-orbitron uppercase text-[10px] font-semibold tracking-widest rounded transition-all cursor-pointer"
              >
                Access Source <ExternalLink className="w-3.5 h-3.5" />
              </a>
            )}
          </div>
        </Html>
      )}
    </group>
  );
}
