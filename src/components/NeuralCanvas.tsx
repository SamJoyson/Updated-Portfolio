"use client";

import { useRef, useEffect, useState } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { Points, PointMaterial } from "@react-three/drei";
import * as THREE from "three";

// Stations import placeholder (will write actual components next)
import CentralCore from "./scenes/CentralCore";
import IdentityScanner from "./scenes/IdentityScanner";
import SkillMatrix from "./scenes/SkillMatrix";
import ProjectVault from "./scenes/ProjectVault";
import AchievementArchive from "./scenes/AchievementArchive";
import CertificationDatabase from "./scenes/CertificationDatabase";
import EducationSector from "./scenes/EducationSector";
import ContactTerminal from "./scenes/ContactTerminal";

// Camera positions and look-at targets for each section
export const KEYFRAMES = [
  { pos: new THREE.Vector3(0, 2, 8), lookAt: new THREE.Vector3(0, 0, 0) },            // 0: Central Core
  { pos: new THREE.Vector3(-14, 1.5, -4), lookAt: new THREE.Vector3(-14, 1, -10) },   // 1: Identity Scanner
  { pos: new THREE.Vector3(14, 2, -14), lookAt: new THREE.Vector3(14, 1, -20) },      // 2: Skill Matrix
  { pos: new THREE.Vector3(0, 2.5, -32), lookAt: new THREE.Vector3(0, 1, -40) },      // 3: Project Vault
  { pos: new THREE.Vector3(-18, 3, -44), lookAt: new THREE.Vector3(-18, 1.5, -50) },   // 4: Achievement Archive
  { pos: new THREE.Vector3(18, 2.2, -59), lookAt: new THREE.Vector3(18, 1, -65) },    // 5: Certification Database
  { pos: new THREE.Vector3(0, -0.2, -74), lookAt: new THREE.Vector3(0, -1.8, -80) },  // 6: Education Sector
  { pos: new THREE.Vector3(0, 1.8, -94), lookAt: new THREE.Vector3(0, 0.5, -100) },    // 7: Contact Terminal
];

// Inner component to animate camera inside Canvas
function SceneManager({ scrollProgress }: { scrollProgress: number }) {
  const { camera } = useThree();
  const mouseRef = useRef({ x: 0, y: 0 });
  const currentPos = useRef(new THREE.Vector3().copy(KEYFRAMES[0].pos));
  const currentLookAt = useRef(new THREE.Vector3().copy(KEYFRAMES[0].lookAt));

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      mouseRef.current.x = (e.clientX / window.innerWidth) - 0.5;
      mouseRef.current.y = (e.clientY / window.innerHeight) - 0.5;
    };
    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, []);

  useFrame((state, delta) => {
    // 1. Calculate camera target path based on scrollProgress (0 to 7)
    const totalKeyframes = KEYFRAMES.length;
    const clampedScroll = Math.max(0, Math.min(scrollProgress * (totalKeyframes - 1), totalKeyframes - 1.001));
    const index = Math.floor(clampedScroll);
    const fraction = clampedScroll - index;

    const startKF = KEYFRAMES[index];
    const endKF = KEYFRAMES[index + 1];

    // Interpolate positions
    const targetPos = new THREE.Vector3().lerpVectors(startKF.pos, endKF.pos, fraction);
    const targetLookAt = new THREE.Vector3().lerpVectors(startKF.lookAt, endKF.lookAt, fraction);

    // Apply mouse parallax offset (sways camera gently)
    const parallaxX = mouseRef.current.x * 1.5;
    const parallaxY = -mouseRef.current.y * 1.0;
    targetPos.x += parallaxX;
    targetPos.y += parallaxY;

    // Smooth camera movements using lerp
    currentPos.current.lerp(targetPos, 0.05); // lerp factor (dampening)
    currentLookAt.current.lerp(targetLookAt, 0.05);

    camera.position.copy(currentPos.current);
    camera.lookAt(currentLookAt.current);
  });

  return (
    <>
      {/* Dynamic light sources following the camera path for local illumination */}
      <ambientLight intensity={0.15} />
      <directionalLight position={[10, 20, 10]} intensity={0.4} color="#00f0ff" />
      <pointLight position={[camera.position.x, camera.position.y, camera.position.z]} intensity={0.6} color="#00f0ff" distance={30} />
      
      {/* Stations in 3D Space */}
      <CentralCore position={[0, 0, 0]} />
      <IdentityScanner position={[-14, 1, -10]} />
      <SkillMatrix position={[14, 1, -20]} />
      <ProjectVault position={[0, 1, -40]} />
      <AchievementArchive position={[-18, 1.5, -50]} />
      <CertificationDatabase position={[18, 1, -65]} />
      <EducationSector position={[0, -1.8, -80]} />
      <ContactTerminal position={[0, 0.5, -100]} />
    </>
  );
}

// Background space particle field
function SpaceParticles() {
  const pointsRef = useRef<THREE.Points>(null);
  
  // Create static coordinates for particles
  const count = 2500;
  const positions = useRef(new Float32Array(count * 3));

  useEffect(() => {
    const array = positions.current;
    for (let i = 0; i < count; i++) {
      // Scatter in a cylindrical path along Z
      const radius = 10 + Math.random() * 30;
      const angle = Math.random() * Math.PI * 2;
      array[i * 3] = Math.cos(angle) * radius;
      array[i * 3 + 1] = (Math.random() - 0.5) * 50;
      array[i * 3 + 2] = Math.random() * -120; // Spread along Z axis
    }
  }, []);

  useFrame((state) => {
    if (pointsRef.current) {
      // Slowly rotate particle field
      pointsRef.current.rotation.z = state.clock.getElapsedTime() * 0.02;
    }
  });

  return (
    <Points ref={pointsRef} positions={positions.current} stride={3} frustumCulled={false}>
      <PointMaterial
        transparent
        color="#00f0ff"
        size={0.06}
        sizeAttenuation={true}
        depthWrite={false}
        opacity={0.3}
      />
    </Points>
  );
}

export default function NeuralCanvas({ scrollProgress }: { scrollProgress: number }) {
  return (
    <div className="fixed inset-0 w-full h-full bg-[#030308] z-10 pointer-events-none">
      <Canvas
        camera={{ fov: 60, near: 0.1, far: 200 }}
        shadows={false}
        gl={{ antialias: true, alpha: false, powerPreference: "high-performance" }}
        className="pointer-events-auto"
      >
        <color attach="background" args={["#030308"]} />
        <fog attach="fog" args={["#030308", 10, 60]} />
        <SpaceParticles />
        <SceneManager scrollProgress={scrollProgress} />
      </Canvas>
    </div>
  );
}
