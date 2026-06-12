"use client";

import { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import { Html } from "@react-three/drei";
import * as THREE from "three";
import { GraduationCap, Landmark, Calendar, BookOpen } from "lucide-react";

interface EducationNode {
  id: number;
  institution: string;
  degree: string;
  period: string;
  grade?: string;
  x: number;
  z: number;
  details: string;
}

const EDUCATION_DATA: EducationNode[] = [
  {
    id: 1,
    institution: "KCG College of Technology",
    degree: "B.E. Computer Science & Engineering",
    period: "2024 – 2028",
    grade: "Pursuing",
    x: -2.0,
    z: -2.0,
    details: "Acquiring strong knowledge in Core Computer Science fundamentals. Active participant in software labs, AI coding workshops, and robotics clusters."
  },
  {
    id: 2,
    institution: "Dominic Savio School",
    degree: "Higher Secondary Education",
    period: "Completed",
    grade: "Classified",
    x: 2.0,
    z: 2.0,
    details: "Graduated with focused studies in Computer Science, Mathematics, and Physics. Laid foundation for core programming paradigms and analytical engineering."
  }
];

export default function EducationSector({ position }: { position: [number, number, number] }) {
  const conveyorRef = useRef<THREE.Group>(null);

  useFrame((state) => {
    const t = state.clock.getElapsedTime();
    if (conveyorRef.current) {
      // Slow rotation of conveyor timeline elements
      conveyorRef.current.children.forEach((child) => {
        if (child instanceof THREE.Mesh && child.name === "roller") {
          child.rotation.z = -t * 0.5;
        }
      });
    }
  });

  return (
    <group position={position} ref={conveyorRef}>
      {/* Central Railway Track Beam (glowing line along Z axis) */}
      <mesh rotation={[0, 0, 0]} position={[0, -0.6, 0]}>
        <boxGeometry args={[0.1, 0.05, 10]} />
        <meshBasicMaterial color="#00f0ff" transparent opacity={0.4} />
      </mesh>

      {/* Railway Sleeper Rails (horizontal ticks) */}
      {Array.from({ length: 11 }).map((_, i) => {
        const zPos = -5 + i * 1.0;
        return (
          <mesh key={`sleeper-${i}`} position={[0, -0.6, zPos]}>
            <boxGeometry args={[1.2, 0.02, 0.15]} />
            <meshBasicMaterial color="#bd00ff" transparent opacity={0.3} />
          </mesh>
        );
      })}

      {/* Roller Conveyors */}
      <mesh name="roller" position={[-2.0, -0.6, -2.0]} rotation={[Math.PI / 2, 0, 0]}>
        <cylinderGeometry args={[0.4, 0.4, 0.8, 12]} />
        <meshBasicMaterial color="#121225" wireframe />
      </mesh>
      <mesh name="roller" position={[2.0, -0.6, 2.0]} rotation={[Math.PI / 2, 0, 0]}>
        <cylinderGeometry args={[0.4, 0.4, 0.8, 12]} />
        <meshBasicMaterial color="#121225" wireframe />
      </mesh>

      {/* Glow path connectors (Lines from track to rollers) */}
      <line>
        <bufferGeometry
          attach="geometry"
          onUpdate={(geom) => {
            geom.setFromPoints([
              new THREE.Vector3(0, -0.6, -2.0),
              new THREE.Vector3(-2.0, -0.6, -2.0)
            ]);
          }}
        />
        <lineBasicMaterial color="#00f0ff" transparent opacity={0.3} />
      </line>
      <line>
        <bufferGeometry
          attach="geometry"
          onUpdate={(geom) => {
            geom.setFromPoints([
              new THREE.Vector3(0, -0.6, 2.0),
              new THREE.Vector3(2.0, -0.6, 2.0)
            ]);
          }}
        />
        <lineBasicMaterial color="#00f0ff" transparent opacity={0.3} />
      </line>

      {/* Educational milestone cards projected above cylinders */}
      {EDUCATION_DATA.map((node) => (
        <group key={node.id} position={[node.x, 0.6, node.z]}>
          {/* Glowing central core node */}
          <mesh>
            <sphereGeometry args={[0.2, 8, 8]} />
            <meshBasicMaterial color={node.id === 1 ? "#00f0ff" : "#bd00ff"} />
          </mesh>
          <mesh scale={[1.8, 1.8, 1.8]}>
            <sphereGeometry args={[0.2, 8, 8]} />
            <meshBasicMaterial color={node.id === 1 ? "#00f0ff" : "#bd00ff"} transparent opacity={0.25} />
          </mesh>

          {/* Floating Certificate Card */}
          <Html distanceFactor={6} center className="pointer-events-none">
            <div className="w-[280px] p-4 border border-white/10 rounded-lg bg-black/90 text-white font-mono text-[10px] space-y-3 shadow-lg hover:border-cyber-cyan/30 transition-all duration-300">
              {/* Card Header */}
              <div className="flex items-center gap-2 border-b border-white/10 pb-2">
                {node.id === 1 ? (
                  <Landmark className="w-4 h-4 text-cyber-cyan" />
                ) : (
                  <BookOpen className="w-4 h-4 text-cyber-purple" />
                )}
                <div>
                  <h4 className="font-orbitron font-bold text-cyber-cyan uppercase tracking-wide leading-tight">
                    {node.institution}
                  </h4>
                  <span className="text-[8px] text-gray-500">{node.degree}</span>
                </div>
              </div>

              {/* Time Frame */}
              <div className="flex justify-between text-[9px] text-gray-400">
                <span className="flex items-center gap-1">
                  <Calendar className="w-3 h-3 text-cyber-purple" /> {node.period}
                </span>
                {node.grade && (
                  <span className="px-1.5 py-0.2 border border-cyber-green/35 text-cyber-green bg-cyber-green/5 rounded uppercase font-semibold text-[8px]">
                    {node.grade}
                  </span>
                )}
              </div>

              {/* Detail Log */}
              <p className="text-[9px] text-gray-400 leading-normal">
                {node.details}
              </p>
            </div>
          </Html>
        </group>
      ))}
    </group>
  );
}
