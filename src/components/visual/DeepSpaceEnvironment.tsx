/**
 * Deep Space Environment Component
 *
 * 3D background using Three.js with:
 * - Parallax mouse movement
 * - Scroll-linked animations
 * - Performance optimization
 * - Error handling
 * - Loading states
 */

'use client';

import React, { useEffect, useRef, useState } from 'react';

declare global {
  interface Window {
    THREE?: any;
  }
}

/**
 * Hook for dynamically loading Three.js
 */
const useThreeScript = (src: string) => {
  const [status, setStatus] = useState<'idle' | 'loading' | 'ready' | 'error'>(
    src ? 'loading' : 'idle'
  );

  useEffect(() => {
    if (!src) {
      setStatus('idle');
      return;
    }

    // Check if script already exists
    const existingScript = document.querySelector(`script[src="${src}"]`) as HTMLScriptElement;
    if (existingScript) {
      const currentStatus = existingScript.getAttribute('data-status') || 'ready';
      setStatus(currentStatus as 'ready' | 'error');

      if (currentStatus === 'loading') {
        const handleLoad = () => setStatus('ready');
        const handleError = () => setStatus('error');
        existingScript.addEventListener('load', handleLoad);
        existingScript.addEventListener('error', handleError);
        return () => {
          existingScript.removeEventListener('load', handleLoad);
          existingScript.removeEventListener('error', handleError);
        };
      }
      return;
    }

    // Create new script element
    const script = document.createElement('script');
    script.src = src;
    script.async = true;
    script.setAttribute('data-status', 'loading');
    document.body.appendChild(script);

    const handleLoad = () => {
      script.setAttribute('data-status', 'ready');
      setStatus('ready');
    };

    const handleError = () => {
      script.setAttribute('data-status', 'error');
      setStatus('error');
    };

    script.addEventListener('load', handleLoad);
    script.addEventListener('error', handleError);

    return () => {
      script.removeEventListener('load', handleLoad);
      script.removeEventListener('error', handleError);
    };
  }, [src]);

  return status;
};

/**
 * Deep Space Environment Component
 */
export const DeepSpaceEnvironment: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const threeStatus = useThreeScript('https://cdnjs.cloudflare.com/ajax/libs/three.js/r128/three.min.js');
  const [hasError, setHasError] = useState(false);

  useEffect(() => {
    if (threeStatus !== 'ready' || !containerRef.current || !window.THREE) {
      return undefined;
    }

    if (hasError) return undefined;

    const container = containerRef.current;
    const THREE = window.THREE;
    let animationFrameId: number;
    let renderer: any | null = null;
    let scene: any | null = null; // Declare scene here to be accessible in cleanup

    try {
      // Clear previous canvas
      while (container.firstChild) {
        container.removeChild(container.firstChild);
      }

      // Scene setup
      scene = new THREE.Scene(); // Assign to the declared scene variable
      scene.fog = new THREE.FogExp2(0x000000, 0.03);

      // Camera setup
      const camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 2000);
      camera.position.z = 10;
      camera.position.y = 0;

      // Renderer setup
      renderer = new THREE.WebGLRenderer({
        alpha: true,
        antialias: true,
        powerPreference: 'high-performance',
      });
      renderer.setSize(window.innerWidth, window.innerHeight);
      renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
      containerRef.current.appendChild(renderer.domElement);

      // Create gradient texture for planes
      const createGradientTexture = () => {
        const canvas = document.createElement('canvas');
        canvas.width = 512;
        canvas.height = 512;
        const ctx = canvas.getContext('2d');
        if (!ctx) return null;

        const gradient = ctx.createLinearGradient(0, 0, 512, 512);
        gradient.addColorStop(0, 'rgba(0, 245, 255, 0.08)');
        gradient.addColorStop(1, 'rgba(0, 0, 0, 0)');
        ctx.fillStyle = gradient;
        ctx.fillRect(0, 0, 512, 512);

        const texture = new THREE.CanvasTexture(canvas);
        texture.needsUpdate = true;
        return texture;
      };

      const gradientTex = createGradientTexture();
      if (!gradientTex) {
        throw new Error('Failed to create gradient texture');
      }

      // Create 3D planes
      const planeGeo = new THREE.PlaneGeometry(60, 35);
      const planeMat = new THREE.MeshBasicMaterial({
        map: gradientTex,
        transparent: true,
        opacity: 1,
        side: THREE.DoubleSide,
        depthWrite: false,
        blending: THREE.NormalBlending,
      });

      const planes = [
        { z: -40, speed: 0.3 },
        { z: -20, speed: 0.6 },
        { z: -10, speed: 0.9 },
      ].map((def) => {
        const mesh = new THREE.Mesh(planeGeo, planeMat.clone());
        mesh.position.z = def.z;
        mesh.userData = { speed: def.speed, initialY: 0 };
        scene.add(mesh);
        return mesh;
      });

      // Create particles
      const particlesGeo = new THREE.BufferGeometry();
      const particleCount = 2000;
      const posArray = new Float32Array(particleCount * 3);

      for (let i = 0; i < particleCount * 3; i += 3) {
        posArray[i] = (Math.random() - 0.5) * 200;
        posArray[i + 1] = (Math.random() - 0.5) * 100;
        posArray[i + 2] = (Math.random() - 0.5) * 100;
      }

      particlesGeo.setAttribute('position', new THREE.BufferAttribute(posArray, 3));

      const particlesMat = new THREE.PointsMaterial({
        size: 0.15,
        color: 0x00f5ff,
        transparent: true,
        opacity: 0.4,
        blending: THREE.AdditiveBlending,
      });

      const particlesMesh = new THREE.Points(particlesGeo, particlesMat);
      scene.add(particlesMesh);

      // Create grid floor
      const gridHelper = new THREE.GridHelper(200, 100, 0x00f5ff, 0x001a20);
      gridHelper.position.y = -10;
      gridHelper.material.transparent = true;
      gridHelper.material.opacity = 0.15;
      scene.add(gridHelper);

      // Mouse tracking
      let mouseX = 0;
      let mouseY = 0;

      const handleMouseMove = (e: MouseEvent) => {
        mouseX = (e.clientX / window.innerWidth) * 2 - 1;
        mouseY = -(e.clientY / window.innerHeight) * 2 + 1;
      };

      const handleResize = () => {
        camera.aspect = window.innerWidth / window.innerHeight;
        camera.updateProjectionMatrix();
        if (renderer) {
          renderer.setSize(window.innerWidth, window.innerHeight);
        }
      };

      window.addEventListener('mousemove', handleMouseMove);
      window.addEventListener('resize', handleResize);

      // Animation loop
      const animate = () => {
        animationFrameId = requestAnimationFrame(animate);
        const time = performance.now() * 0.001;
        const scrollY = window.scrollY;

        // Animate planes
        const targetRotationY = mouseX * 0.087;
        planes.forEach((mesh) => {
          mesh.rotation.y += (targetRotationY - mesh.rotation.y) * 0.05;
          const targetY = scrollY * mesh.userData.speed * 0.02;
          mesh.position.y += (targetY - mesh.position.y) * 0.1;
        });

        // Animate particles
        particlesMesh.rotation.y = time * 0.05;
        particlesMesh.rotation.x = time * 0.02;

        // Camera sway
        camera.position.x += (mouseX * 5 - camera.position.x) * 0.05;
        camera.position.y += (-mouseY * 2 - camera.position.y) * 0.05;
        camera.lookAt(0, 0, -50);

        if (renderer) {
          renderer.render(scene, camera);
        }
      };

      animate();

      // Cleanup
      return () => {
        window.removeEventListener('mousemove', handleMouseMove);
        window.removeEventListener('resize', handleResize);
        cancelAnimationFrame(animationFrameId);
        if (renderer && containerRef.current) {
          containerRef.current.innerHTML = '';
        }
      };
    } catch (error) {
      console.error('DeepSpaceEnvironment error:', error);
      setHasError(true);
      if (renderer && containerRef.current) {
        containerRef.current.innerHTML = '';
      }
      return undefined;
    }
  }, [threeStatus, hasError]);

  if (hasError) {
    return null; // Gracefully fall back to solid background
  }

  return <div ref={containerRef} className="fixed inset-0 z-0 pointer-events-none" />;
};