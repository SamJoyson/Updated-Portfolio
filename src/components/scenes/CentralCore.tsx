"use client";

import { useRef, useMemo } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { HologramShaderMaterial } from "../shaders/HologramMaterial";

export default function CentralCore({ position }: { position: [number, number, number] }) {
  const coreRef = useRef<THREE.Mesh>(null);
  const ring1Ref = useRef<THREE.Mesh>(null);
  const ring2Ref = useRef<THREE.Mesh>(null);

  const hologramMaterial = useMemo(() => {
    const mat = new HologramShaderMaterial();
    mat.uniforms.uColor.value = new THREE.Color("#00f0ff");
    mat.uniforms.uGlowInternal.value = 0.1;
    mat.uniforms.uGlowExternal.value = 2.5;
    mat.uniforms.uScanlineSpeed.value = 2.5;
    mat.uniforms.uScanlineDensity.value = 20.0;
    mat.uniforms.uGlitchSpeed.value = 10.0;
    mat.uniforms.uGlitchStrength.value = 0.03;
    mat.transparent = true;
    mat.depthWrite = false;
    mat.blending = THREE.AdditiveBlending;
    return mat;
  }, []);

  useFrame((state) => {
    const time = state.clock.getElapsedTime();

    // Rotate core sphere
    if (coreRef.current) {
      coreRef.current.rotation.y = time * 0.15;
      coreRef.current.rotation.x = time * 0.08;
      // Pulse scale slightly
      const scale = 1.0 + Math.sin(time * 2.0) * 0.05;
      coreRef.current.scale.set(scale, scale, scale);
    }

    // Rotate gyroscopic rings
    if (ring1Ref.current) {
      ring1Ref.current.rotation.x = time * 0.25;
      ring1Ref.current.rotation.y = time * 0.12;
    }
    if (ring2Ref.current) {
      ring2Ref.current.rotation.y = -time * 0.2;
      ring2Ref.current.rotation.z = time * 0.15;
    }

    // Update shader time uniform
    if (hologramMaterial) {
      hologramMaterial.uniforms.uTime.value = time;
    }
  });

  return (
    <group position={position}>
      {/* 3D Holographic AI Core Sphere */}
      <mesh ref={coreRef}>
        <sphereGeometry args={[1.5, 32, 32]} />
        <primitive object={hologramMaterial} attach="material" />
      </mesh>

      {/* Internal Wireframe Core (adds techno complexity) */}
      <mesh>
        <sphereGeometry args={[1.1, 16, 16]} />
        <meshBasicMaterial
          color="#00f0ff"
          wireframe
          transparent
          opacity={0.15}
          blending={THREE.AdditiveBlending}
        />
      </mesh>

      {/* Orbiting Ring 1 (X/Y) */}
      <mesh ref={ring1Ref}>
        <torusGeometry args={[2.2, 0.03, 8, 64]} />
        <meshBasicMaterial
          color="#bd00ff"
          transparent
          opacity={0.4}
          blending={THREE.AdditiveBlending}
        />
      </mesh>

      {/* Orbiting Ring 2 (Y/Z) */}
      <mesh ref={ring2Ref}>
        <torusGeometry args={[2.5, 0.02, 6, 64]} />
        <meshBasicMaterial
          color="#00f0ff"
          transparent
          opacity={0.3}
          blending={THREE.AdditiveBlending}
        />
      </mesh>

      {/* Glowing center point light */}
      <pointLight intensity={1.5} distance={10} color="#00f0ff" />
    </group>
  );
}
