"use client";

import * as THREE from "three";
import { shaderMaterial } from "@react-three/drei";
import { extend } from "@react-three/fiber";

// Custom Hologram Shader Definition
const HologramShaderMaterial = shaderMaterial(
  {
    uTime: 0,
    uColor: new THREE.Color("#00f0ff"),
    uGlowInternal: 0.15,
    uGlowExternal: 2.0,
    uScanlineSpeed: 4.0,
    uScanlineDensity: 15.0,
    uGlitchSpeed: 15.0,
    uGlitchStrength: 0.04,
  },
  // Vertex Shader
  `
  uniform float uTime;
  uniform float uGlitchSpeed;
  uniform float uGlitchStrength;
  varying vec3 vNormal;
  varying vec3 vPosition;
  varying vec2 vUv;

  // Simple pseudo-random hash
  float hash(float n) { return fract(sin(n) * 43758.5453123); }

  // 3D Noise function for glitches
  float noise(vec3 x) {
    vec3 p = floor(x);
    vec3 f = fract(x);
    f = f*f*(3.0-2.0*f);
    float n = p.x + p.y*57.0 + 113.0*p.z;
    return mix(mix(mix( hash(n+  0.0), hash(n+  1.0),f.x),
                   mix( hash(n+ 57.0), hash(n+ 58.0),f.x),f.y),
               mix(mix( hash(n+113.0), hash(n+114.0),f.x),
                   mix( hash(n+170.0), hash(n+171.0),f.x),f.y),f.z);
  }

  void main() {
    // Pass normal and position
    vNormal = normalize(normalMatrix * normal);
    vPosition = position;
    vUv = uv;

    vec3 pos = position;
    float glitchTime = uTime * uGlitchSpeed;
    
    // Calculate noise based on vertical coordinate and time
    float glitchNoise = noise(vec3(pos.y * 5.0, glitchTime, 0.0));
    
    // Apply horizontal shift if noise threshold is met (cyber glitch effect)
    if (glitchNoise > 0.88) {
      pos.x += sin(glitchTime * 25.0) * uGlitchStrength * glitchNoise;
      pos.z += cos(glitchTime * 15.0) * uGlitchStrength * glitchNoise;
    }

    gl_Position = projectionMatrix * modelViewMatrix * vec4(pos, 1.0);
  }
  `,
  // Fragment Shader
  `
  uniform float uTime;
  uniform vec3 uColor;
  uniform float uGlowInternal;
  uniform float uGlowExternal;
  uniform float uScanlineSpeed;
  uniform float uScanlineDensity;
  varying vec3 vNormal;
  varying vec3 vPosition;
  varying vec2 vUv;

  void main() {
    // Fresnel glow effect (edge highlighting)
    // vNormal.z represents normal facing camera in view coordinates
    float fresnel = 1.0 - abs(vNormal.z);
    fresnel = pow(fresnel, uGlowExternal);

    // Horizontal scanline movement
    float scanline = sin(vPosition.y * uScanlineDensity - uTime * uScanlineSpeed) * 0.5 + 0.5;
    scanline = pow(scanline, 2.5); // sharpen scanlines

    // Alpha mask combines ambient transparency, edge glow, and scanlines
    float alpha = mix(uGlowInternal, 1.0, fresnel);
    alpha *= (0.25 + 0.75 * scanline);

    // Dynamic high-speed flickering/noise
    float flicker = sin(uTime * 60.0) * 0.07 + 0.93;
    alpha *= flicker;

    // Combine neon base color with glow highlighting
    vec3 finalColor = uColor;
    finalColor += vec3(fresnel * 0.4);

    gl_FragColor = vec4(finalColor, alpha);
  }
  `
);

// Extend fiber namespace to include this custom tag
extend({ HologramShaderMaterial });

export { HologramShaderMaterial };
