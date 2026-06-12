"use client";

import { useRef, useState } from "react";
import { useFrame } from "@react-three/fiber";
import { Html } from "@react-three/drei";
import * as THREE from "three";
import { synthAudio } from "@/utils/synthAudio";
import { Award, Trophy, Milestone, Sparkles, X } from "lucide-react";

interface AchievementData {
  id: number;
  title: string;
  badge: string;
  description: string;
  icon: React.ReactNode;
  details: string[];
}

const ACHIEVEMENTS: AchievementData[] = [
  {
    id: 1,
    title: "Science Fest 2nd Prize",
    badge: "Robotics Award",
    description: "Honored with the 2nd prize at Science Fest for the 'Human Following Robot'. Recognizes hardware innovation and sensor loop speed.",
    icon: <Trophy className="w-5 h-5 text-cyber-green" />,
    details: [
      "Secured 2nd place among 50+ competing engineering projects",
      "Demonstrated ultrasonic sensor-guided micro-servos integration",
      "Praised by academic and industrial panels for obstacle avoidance mechanics"
    ]
  },
  {
    id: 2,
    title: "Software & Game Dev Core",
    badge: "Systems Architect",
    description: "Assembled multiple full stack applications and game logic structures, blending backend databases with graphic systems.",
    icon: <Award className="w-5 h-5 text-cyber-cyan" />,
    details: [
      "Built Wumpus Hunter adventure simulation mapping matrix state trees",
      "Constructed multiple secure full stack websites and custom AI modules",
      "Acquired deep knowledge of structural patterns and algorithms"
    ]
  },
  {
    id: 3,
    title: "Classified Cybersecurity Path",
    badge: "Continuous Learner",
    description: "Actively studying emerging topics in network security, decryption, and secure socket protocols.",
    icon: <Milestone className="w-5 h-5 text-cyber-purple" />,
    details: [
      "Acquired NPTEL certification in Computer Networks & Internet Protocols",
      "Continuously building secure, robust network models with socket structures",
      "Fascinated by advanced cryptographic frameworks and digital core defenses"
    ]
  }
];

export default function AchievementArchive({ position }: { position: [number, number, number] }) {
  const [selectedItem, setSelectedItem] = useState<AchievementData | null>(null);
  const [hoveredIdx, setHoveredIdx] = useState<number | null>(null);
  const showcasesRef = useRef<THREE.Group>(null);

  useFrame((state) => {
    const t = state.clock.getElapsedTime();
    if (showcasesRef.current) {
      // Gentle floating animation for cases
      showcasesRef.current.position.y = Math.sin(t * 1.5) * 0.1;
    }
  });

  const handleOpenItem = (item: AchievementData) => {
    setSelectedItem(item);
    synthAudio.playAccessGranted();
  };

  const handleCloseItem = () => {
    setSelectedItem(null);
    synthAudio.playClick();
  };

  return (
    <group position={position}>
      {/* 3D Glass Cabinets */}
      <group ref={showcasesRef}>
        {ACHIEVEMENTS.map((item, idx) => {
          const xOffset = (idx - 1) * 3; // Space them out
          const isHovered = hoveredIdx === idx;
          return (
            <group key={item.id} position={[xOffset, 0, 0]}>
              {/* Glass Case Frame (Wireframe) */}
              <mesh
                onPointerOver={() => { setHoveredIdx(idx); synthAudio.playClick(); }}
                onPointerOut={() => setHoveredIdx(null)}
                onClick={() => handleOpenItem(item)}
              >
                <boxGeometry args={[1.5, 2, 1.5]} />
                <meshBasicMaterial
                  color={isHovered ? "#39ff14" : "#00f0ff"}
                  wireframe
                  transparent
                  opacity={isHovered ? 0.4 : 0.15}
                />
              </mesh>

              {/* Inside Glass Surface Reflection */}
              <mesh position={[0, 0, 0]}>
                <boxGeometry args={[1.48, 1.98, 1.48]} />
                <meshStandardMaterial
                  color="#121225"
                  transparent
                  opacity={0.15}
                  roughness={0.01}
                  metalness={0.9}
                />
              </mesh>

              {/* Pedestal Base */}
              <mesh position={[0, -0.9, 0]}>
                <cylinderGeometry args={[0.5, 0.6, 0.2, 16]} />
                <meshStandardMaterial color="#05050f" roughness={0.3} metalness={0.8} />
              </mesh>

              {/* Floating Award Core inside the case */}
              <mesh position={[0, 0.1, 0]}>
                <octahedronGeometry args={[0.35]} />
                <meshBasicMaterial
                  color={isHovered ? "#39ff14" : idx === 0 ? "#00f0ff" : idx === 1 ? "#bd00ff" : "#ff0055"}
                  wireframe
                />
              </mesh>

              {/* Orbiting particles inside cabinet */}
              <mesh position={[0, 0.1, 0]} rotation={[idx * 0.5, idx * 0.3, 0]}>
                <ringGeometry args={[0.42, 0.45, 16]} />
                <meshBasicMaterial
                  color="#bd00ff"
                  transparent
                  opacity={isHovered ? 0.5 : 0.2}
                />
              </mesh>

              {/* Floating text labels above showcases */}
              <Html distanceFactor={6} position={[0, 1.2, 0]} center className="pointer-events-none">
                <div className={`px-2 py-0.5 border text-[8px] font-mono rounded whitespace-nowrap transition-colors duration-300 ${
                  isHovered ? "border-cyber-green text-cyber-green bg-black/90" : "border-cyber-cyan/25 text-cyber-cyan bg-black/50"
                }`}>
                  {item.badge}
                </div>
              </Html>
            </group>
          );
        })}
      </group>

      {/* Holographic detail player */}
      {selectedItem && (
        <Html position={[0, 1.5, 0]} center className="pointer-events-none z-50">
          <div className="w-[340px] p-5 border border-cyber-green/40 rounded-lg bg-[#030308]/95 text-white font-mono text-xs space-y-4 shadow-[0_0_20px_rgba(57,255,20,0.15)] relative pointer-events-auto">
            {/* Close */}
            <button
              onClick={handleCloseItem}
              className="absolute top-3 right-3 text-gray-400 hover:text-cyber-magenta transition-colors cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>

            {/* Header */}
            <div className="flex items-center gap-2 border-b border-white/10 pb-2">
              {selectedItem.icon}
              <div>
                <h3 className="font-orbitron font-bold text-cyber-green uppercase tracking-widest text-xs">
                  {selectedItem.title}
                </h3>
                <span className="text-[9px] text-cyber-purple uppercase font-semibold">{selectedItem.badge}</span>
              </div>
            </div>

            {/* Description */}
            <p className="text-[10px] leading-relaxed text-gray-300">
              {selectedItem.description}
            </p>

            {/* Detailed milestones */}
            <div className="space-y-2 pt-2 border-t border-white/5">
              <div className="text-[9px] text-cyber-cyan uppercase tracking-wider font-semibold flex items-center gap-1">
                <Sparkles className="w-3 h-3 text-cyber-cyan animate-pulse" /> Memory Record Log:
              </div>
              <ul className="space-y-1.5 text-[10px] text-gray-400 list-none">
                {selectedItem.details.map((detail, idx) => (
                  <li key={idx} className="flex items-start gap-1">
                    <span className="text-cyber-cyan font-bold">•</span>
                    <span>{detail}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </Html>
      )}
    </group>
  );
}
