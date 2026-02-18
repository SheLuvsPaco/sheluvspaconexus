// eslint-disable-next-line @typescript-eslint/ban-ts-comment
// @ts-nocheck
/* eslint-disable */
'use client';

import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { useRef } from 'react';
import * as THREE from 'three';
import { useMousePosition } from '@/context/MousePositionContext';

const LiquidShaderMaterial = {
    uniforms: {
        uTime: { value: 0 },
        uMouse: { value: new THREE.Vector2(0, 0) },
        uResolution: { value: new THREE.Vector2(1, 1) },
        uColor: { value: new THREE.Color('#0EA5E9') }, // Acid Lime
    },
    vertexShader: `
    varying vec2 vUv;
    void main() {
      vUv = uv;
      gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
    }
  `,
    fragmentShader: `
    uniform float uTime;
    uniform vec2 uMouse;
    uniform vec2 uResolution;
    uniform vec3 uColor;
    varying vec2 vUv;

    // Noise function
    float random(vec2 st) {
      return fract(sin(dot(st.xy, vec2(12.9898,78.233))) * 43758.5453123);
    }

    void main() {
      vec2 uv = vUv;
      
      // Aspect ratio correction (assume plane covers screen)
      float aspect = uResolution.x / uResolution.y;
      // uv.x *= aspect; 
      // Mouse needs to be in UV space (0-1)
      
      // Calculate distance from mouse
      vec2 mouse = uMouse;
      float dist = distance(uv, mouse);
      
      // Distortion effect (Liquid Lens)
      float radius = 0.25;
      float strength = 0.15;
      float influence = smoothstep(radius, 0.0, dist);
      
      vec2 distortion = normalize(uv - mouse) * strength * influence;
      
      // Apply distortion to UV for grid
      vec2 distortedUv = uv - distortion;
      
      // Create Grid
      float gridSize = 20.0;
      vec2 grid = fract(distortedUv * gridSize);
      
      // Line thickness
      float thickness = 0.02;
      float line = step(1.0 - thickness, grid.x) + step(1.0 - thickness, grid.y);
      
      // Faint background noise
      float noise = random(uv + uTime * 0.1) * 0.03;
      
      // Color mixing
      // Base dark color
      vec3 color = vec3(0.05) + noise;
      
      // Add grid lines (faint white/grey)
      color = mix(color, vec3(0.2), line);
      
      // Add "Lens" highlight (faint accent glow around cursor)
      color += uColor * influence * 0.1;
      
      gl_FragColor = vec4(color, 1.0);
    }
  `
};

function LiquidPlane() {
    const mesh = useRef<THREE.Mesh>(null);
    const { smoothX, smoothY } = useMousePosition();
    const { viewport, size } = useThree();

    useFrame((state: any) => {
        if (mesh.current) {
            const material = mesh.current.material as THREE.ShaderMaterial;
            if (material.uniforms) {
                material.uniforms.uTime.value = state.clock.getElapsedTime();

                // Convert screen pixels to UV (0-1)
                // This requires knowing the plane size relative to screen
                // Assuming plane fills viewport
                const x = smoothX.get() / size.width;
                const y = 1 - (smoothY.get() / size.height); // Flip Y for shader UV

                material.uniforms.uMouse.value.set(x, y);
                material.uniforms.uResolution.value.set(size.width, size.height);
            }
        }
    });

    return (
        <mesh ref={mesh} scale={[viewport.width, viewport.height, 1]}>
            <planeGeometry args={[1, 1]} />
            <shaderMaterial
                args={[LiquidShaderMaterial]}
                transparent
            />
        </mesh>
    );
}

export default function LiquidBackground() {
    return (
        <div className="fixed inset-0 z-[-1] pointer-events-none bg-background">
            <Canvas camera={{ position: [0, 0, 1] }}>
                <LiquidPlane />
            </Canvas>
        </div>
    );
}
