"use client";

import { useRef, useState } from "react";
import { useFrame } from "@react-three/fiber";
import { Html } from "@react-three/drei";
import * as THREE from "three";
import { synthAudio } from "@/utils/synthAudio";
import { Shield, Fingerprint, Award, CheckCircle } from "lucide-react";

export default function IdentityScanner({ position }: { position: [number, number, number] }) {
  const [isScanning, setIsScanning] = useState(false);
  const [scanComplete, setScanComplete] = useState(false);
  const [scanProgress, setScanProgress] = useState(0);

  const laserRef = useRef<THREE.Mesh>(null);
  const baseRef = useRef<THREE.Mesh>(null);
  
  useFrame((state) => {
    const time = state.clock.getElapsedTime();

    // Laser scanning oscillation
    if (laserRef.current && isScanning && !scanComplete) {
      laserRef.current.position.y = Math.sin(time * 6.0) * 0.6 + 0.1;
      
      // Update scan progress
      setScanProgress((prev) => {
        if (prev >= 100) {
          setScanComplete(true);
          setIsScanning(false);
          synthAudio.playAccessGranted();
          return 100;
        }
        return prev + 1.2;
      });
    }

    // Gentle base rotation
    if (baseRef.current) {
      baseRef.current.rotation.y = time * 0.2;
    }
  });

  const handleStartScan = () => {
    if (scanComplete) return;
    setIsScanning(true);
    setScanProgress(0);
    synthAudio.playScan();
  };

  const handleResetScan = () => {
    setScanComplete(false);
    setIsScanning(false);
    setScanProgress(0);
    synthAudio.playClick();
  };

  return (
    <group position={position}>
      {/* Biometric Scanner Platform Base */}
      <mesh ref={baseRef} position={[0, -0.6, 0]}>
        <cylinderGeometry args={[2, 2.2, 0.2, 32]} />
        <meshStandardMaterial
          color="#121225"
          roughness={0.2}
          metalness={0.8}
          emissive="#39ff14"
          emissiveIntensity={isScanning ? 0.8 : 0.1}
        />
      </mesh>

      {/* Grid Pattern on Platform */}
      <mesh position={[0, -0.49, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <planeGeometry args={[2.8, 2.8]} />
        <meshBasicMaterial
          color={scanComplete ? "#00f0ff" : "#39ff14"}
          wireframe
          transparent
          opacity={0.3}
        />
      </mesh>

      {/* Laser Scanning Grid Line */}
      {isScanning && !scanComplete && (
        <mesh ref={laserRef} position={[0, 0.1, 0]}>
          <boxGeometry args={[3.2, 0.05, 3.2]} />
          <meshBasicMaterial
            color="#39ff14"
            transparent
            opacity={0.8}
            blending={THREE.AdditiveBlending}
          />
        </mesh>
      )}

      {/* 3D Holographic Projected Interface */}
      <Html
        position={[0, 1.2, 0]}
        transform
        occlude="blending"
        distanceFactor={6}
        className="pointer-events-auto select-none"
      >
        <div className={`w-[350px] p-6 border rounded-lg transition-all duration-700 font-mono ${
          scanComplete
            ? "cyber-hud border-cyber-cyan/30 text-white" 
            : isScanning 
            ? "cyber-hud border-cyber-green/40 text-cyber-green/90" 
            : "cyber-hud border-cyber-cyan/10 text-gray-500 opacity-80"
        }`}>
          {/* Laser scan lines effect */}
          {isScanning && <div className="scan-laser" />}
          
          <div className="flex items-center justify-between border-b border-white/10 pb-3 mb-4">
            <div className="flex items-center gap-2">
              <Fingerprint className={`w-5 h-5 ${scanComplete ? "text-cyber-cyan animate-pulse" : isScanning ? "text-cyber-green animate-spin" : "text-gray-500"}`} />
              <span className="font-orbitron tracking-widest text-xs uppercase font-semibold">
                {scanComplete ? "Profile Unlocked" : isScanning ? "Authenticating..." : "Scanner Locked"}
              </span>
            </div>
            <span className="text-[10px] opacity-60">ID: SJ-2024-28</span>
          </div>

          {!scanComplete && !isScanning && (
            <div className="text-center py-6 space-y-4">
              <p className="text-xs text-gray-400">
                A biometric signature is required to read profile files.
              </p>
              <button
                onClick={handleStartScan}
                className="px-4 py-2 border border-cyber-green/30 bg-cyber-green/5 text-cyber-green hover:bg-cyber-green hover:text-black text-xs font-orbitron uppercase tracking-widest transition-all rounded cursor-pointer"
              >
                Scan Credentials
              </button>
            </div>
          )}

          {isScanning && !scanComplete && (
            <div className="py-6 space-y-4 text-center">
              <div className="text-sm font-semibold uppercase tracking-widest">
                Decrypting Signature...
              </div>
              <div className="text-2xl font-bold">{Math.floor(scanProgress)}%</div>
              <div className="w-full bg-cyber-green/10 h-1 rounded overflow-hidden">
                <div className="bg-cyber-green h-full" style={{ width: `${scanProgress}%` }} />
              </div>
            </div>
          )}

          {scanComplete && (
            <div className="space-y-4">
              <div>
                <h2 className="text-lg font-bold font-orbitron text-cyber-cyan uppercase tracking-widest">
                  Sam Joyson S
                </h2>
                <div className="text-[10px] text-cyber-purple uppercase tracking-wider font-semibold mt-0.5">
                  Computer Science & Engineering Student
                </div>
              </div>

              <p className="text-xs leading-relaxed text-gray-300">
                Motivated CSE undergraduate. Highly experienced in full stack web development, robotics systems, and machine learning models. Built to solve real world computational and physical automation challenges.
              </p>

              <div className="space-y-2 pt-2 border-t border-white/10 text-[11px]">
                <div className="flex items-center gap-2 text-gray-400">
                  <CheckCircle className="w-3.5 h-3.5 text-cyber-cyan" />
                  <span>C, Java, Python, C++, SQL</span>
                </div>
                <div className="flex items-center gap-2 text-gray-400">
                  <CheckCircle className="w-3.5 h-3.5 text-cyber-cyan" />
                  <span>Embedded Systems & Arduino</span>
                </div>
                <div className="flex items-center gap-2 text-gray-400">
                  <CheckCircle className="w-3.5 h-3.5 text-cyber-cyan" />
                  <span>Passionate about Emerging AI Technologies</span>
                </div>
              </div>

              <div className="flex justify-between items-center pt-2">
                <div className="text-[10px] text-cyber-green uppercase flex items-center gap-1">
                  <Award className="w-3 h-3" /> Grid Verified
                </div>
                <button
                  onClick={handleResetScan}
                  className="text-[9px] text-gray-400 hover:text-cyber-cyan underline transition-colors cursor-pointer"
                >
                  Relock Scanner
                </button>
              </div>
            </div>
          )}
        </div>
      </Html>
    </group>
  );
}
