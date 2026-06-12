"use client";

import { useRef, useState, useMemo } from "react";
import { useFrame } from "@react-three/fiber";
import { Html } from "@react-three/drei";
import * as THREE from "three";
import { synthAudio } from "@/utils/synthAudio";

interface SkillNode {
  name: string;
  pos: THREE.Vector3;
  color: string;
  isCategory: boolean;
  parentPos?: THREE.Vector3;
  desc?: string;
}

const SKILLS_DATA = [
  {
    category: "Programming",
    color: "#00f0ff", // cyan
    desc: "Core systems & logic",
    skills: [
      { name: "C", desc: "Low level programming" },
      { name: "Java", desc: "Enterprise & OOP applications" },
      { name: "Python", desc: "AI, ML, and scripting" },
      { name: "C++", desc: "Performance & DSA solving" }
    ],
  },
  {
    category: "Databases",
    color: "#bd00ff", // purple
    desc: "Data modeling & warehousing",
    skills: [
      { name: "MySQL", desc: "Relational storage systems" },
      { name: "MongoDB", desc: "Document-oriented databases" },
      { name: "Neo4j", desc: "Graph database modeling" },
      { name: "ClickHouse", desc: "Columnar OLAP query engine" }
    ],
  },
  {
    category: "Core Concepts",
    color: "#39ff14", // green
    desc: "Engineering fundamentals",
    skills: [
      { name: "Data Structures", desc: "Optimizing code execution" },
      { name: "OOP", desc: "Robust software architecture" },
      { name: "Problem Solving", desc: "Algorithmic thinking" },
      { name: "Database Fundamentals", desc: "Normalization & Indexes" },
      { name: "Computer Networks", desc: "TCP/IP & socket grid routing" }
    ],
  },
  {
    category: "Web Dev",
    color: "#ff0055", // red-magenta
    desc: "Client interfaces & systems",
    skills: [
      { name: "HTML", desc: "Semantic site wireframes" },
      { name: "CSS", desc: "Layouts, animations, and graphics" },
      { name: "JavaScript", desc: "Dynamic script mechanics" }
    ],
  },
  {
    category: "Tools",
    color: "#ffaa00", // orange
    desc: "Automation & firmware",
    skills: [
      { name: "Git", desc: "Source control branching" },
      { name: "APIs", desc: "JSON REST/GraphQL sockets" },
      { name: "Arduino", desc: "Robotics microcontrollers" }
    ],
  },
];

export default function SkillMatrix({ position }: { position: [number, number, number] }) {
  const groupRef = useRef<THREE.Group>(null);
  const [hoveredNode, setHoveredNode] = useState<SkillNode | null>(null);

  // Generate node positions mathematically in 3D
  const nodes = useMemo(() => {
    const list: SkillNode[] = [];
    const center = new THREE.Vector3(0, 0, 0);

    SKILLS_DATA.forEach((cat, cIdx) => {
      // Position category hubs on a circle around Y
      const catAngle = (cIdx / SKILLS_DATA.length) * Math.PI * 2;
      const catRadius = 3.5;
      const catY = Math.sin(cIdx * 1.5) * 0.6;
      const catPos = new THREE.Vector3(
        Math.cos(catAngle) * catRadius,
        catY,
        Math.sin(catAngle) * catRadius
      );

      list.push({
        name: cat.category,
        pos: catPos,
        color: cat.color,
        isCategory: true,
        parentPos: center,
        desc: cat.desc
      });

      // Position individual skills orbiting the category hub
      cat.skills.forEach((skill, sIdx) => {
        const skillAngle = (sIdx / cat.skills.length) * Math.PI * 2;
        const skillRadius = 1.3;
        const skillPos = new THREE.Vector3(
          catPos.x + Math.cos(skillAngle) * skillRadius,
          catPos.y + (Math.random() - 0.5) * 0.8,
          catPos.z + Math.sin(skillAngle) * skillRadius
        );

        list.push({
          name: skill.name,
          pos: skillPos,
          color: cat.color,
          isCategory: false,
          parentPos: catPos,
          desc: skill.desc
        });
      });
    });

    return list;
  }, []);

  const lineObjects = useMemo(() => {
    return nodes.map((node) => {
      if (!node.parentPos) return null;
      const points = [node.pos, node.parentPos];
      const lineGeometry = new THREE.BufferGeometry().setFromPoints(points);
      const lineMaterial = new THREE.LineBasicMaterial({
        color: node.color,
        transparent: true,
        opacity: node.isCategory ? 0.25 : 0.12,
        blending: THREE.AdditiveBlending,
      });
      return new THREE.Line(lineGeometry, lineMaterial);
    }).filter((x) => x !== null) as any[];
  }, [nodes]);

  useFrame((state) => {
    const time = state.clock.getElapsedTime();
    if (groupRef.current) {
      // Spin the whole matrix chamber slowly
      groupRef.current.rotation.y = time * 0.08;
    }
  });

  return (
    <group position={position}>
      {/* Central Database Core Core */}
      <mesh>
        <octahedronGeometry args={[0.6]} />
        <meshBasicMaterial color="#00f0ff" wireframe />
      </mesh>
      <mesh scale={[0.4, 0.4, 0.4]}>
        <octahedronGeometry args={[0.6]} />
        <meshBasicMaterial color="#bd00ff" transparent opacity={0.6} />
      </mesh>

      <group ref={groupRef}>
        {/* Constellation Connector Lines */}
        {lineObjects.map((lineObj, idx) => (
          <primitive key={`line-${idx}`} object={lineObj} />
        ))}

        {/* Nodes and Labels */}
        {nodes.map((node, idx) => {
          const isCurrentHovered = hoveredNode?.name === node.name;
          return (
            <group key={`node-${idx}`} position={node.pos}>
              {/* Interacting Node mesh */}
              <mesh
                onPointerOver={(e) => {
                  e.stopPropagation();
                  setHoveredNode(node);
                  synthAudio.playClick();
                }}
                onPointerOut={(e) => {
                  e.stopPropagation();
                  setHoveredNode(null);
                }}
              >
                {node.isCategory ? (
                  <sphereGeometry args={[0.18, 16, 16]} />
                ) : (
                  <boxGeometry args={[0.1, 0.1, 0.1]} />
                )}
                <meshBasicMaterial
                  color={isCurrentHovered ? "#39ff14" : node.color}
                  transparent
                  opacity={node.isCategory ? 0.8 : 0.6}
                />
              </mesh>

              {/* Glowing ring under category nodes */}
              {node.isCategory && (
                <mesh rotation={[-Math.PI / 2, 0, 0]}>
                  <ringGeometry args={[0.22, 0.24, 16]} />
                  <meshBasicMaterial
                    color={node.color}
                    transparent
                    opacity={0.3}
                    blending={THREE.AdditiveBlending}
                  />
                </mesh>
              )}

              {/* Holographic label */}
              <Html
                distanceFactor={7}
                center
                className="pointer-events-none"
              >
                <div
                  className={`px-2.5 py-1 rounded border text-[9px] font-mono whitespace-nowrap transition-all duration-300 ${
                    isCurrentHovered
                      ? "bg-black/90 text-cyber-green border-cyber-green scale-110 shadow-[0_0_10px_rgba(57,255,20,0.3)]"
                      : node.isCategory
                      ? "bg-black/75 text-white border-white/20 scale-100"
                      : "bg-black/40 text-gray-400 border-white/5 text-[8px]"
                  }`}
                  style={{
                    borderColor: isCurrentHovered ? "#39ff14" : `${node.color}40`,
                  }}
                >
                  {node.name}
                </div>
              </Html>
            </group>
          );
        })}
      </group>

      {/* Floating Info Desk Card when a node is hovered */}
      {hoveredNode && (
        <Html
          position={[0, -2.0, 0]}
          center
          className="pointer-events-none"
        >
          <div className="w-[260px] p-3 border border-cyber-cyan/30 rounded-md bg-black/95 text-white font-mono text-[10px] space-y-1 text-center transition-opacity duration-300">
            <div className="flex justify-between items-center border-b border-white/10 pb-1">
              <span className="text-cyber-cyan font-orbitron uppercase tracking-widest font-semibold">
                Grid Database Node
              </span>
              <span style={{ color: hoveredNode.color }} className="font-semibold uppercase">
                {hoveredNode.isCategory ? "Hub" : "Skill"}
              </span>
            </div>
            <div className="text-sm font-semibold mt-1 font-orbitron tracking-wide text-cyber-green">
              {hoveredNode.name}
            </div>
            {hoveredNode.desc && <p className="text-gray-400 text-[9px]">{hoveredNode.desc}</p>}
          </div>
        </Html>
      )}
    </group>
  );
}
