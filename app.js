import React, { useState, useEffect, useRef } from 'react';
import { 
  ArrowRight, 
  Cpu, 
  Zap, 
  Globe, 
  Clock, 
  Shield, 
  BarChart3, 
  CheckCircle,
  Lock,
  MessageSquare,
  Users,
  ChevronRight,
  Star
} from 'lucide-react';

/**
 * UTILITIES & HOOKS
 */

// Dynamic Script Loader for Three.js
const useScript = (src) => {
  const [status, setStatus] = useState(src ? "loading" : "idle");
  useEffect(() => {
    if (!src) { setStatus("idle"); return; }
    let script = document.querySelector(`script[src="${src}"]`);
    if (!script) {
      script = document.createElement("script");
      script.src = src;
      script.async = true;
      script.setAttribute("data-status", "loading");
      document.body.appendChild(script);
      const setAttributeFromEvent = (event) => {
        script.setAttribute("data-status", event.type === "load" ? "ready" : "error");
        setStatus(event.type === "load" ? "ready" : "error");
      };
      script.addEventListener("load", setAttributeFromEvent);
      script.addEventListener("error", setAttributeFromEvent);
    } else {
      // If script exists, check its current status or default to ready if unknown
      const currentStatus = script.getAttribute("data-status") || "ready";
      setStatus(currentStatus);
      // Ensure we catch the load event if it's still loading
      if (currentStatus === "loading") {
         const setAttributeFromEvent = (event) => {
            script.setAttribute("data-status", event.type === "load" ? "ready" : "error");
            setStatus(event.type === "load" ? "ready" : "error");
         };
         script.addEventListener("load", setAttributeFromEvent);
         script.addEventListener("error", setAttributeFromEvent);
      }
    }
  }, [src]);
  return status;
};

// Hook for mouse position (normalized -1 to 1)
const useMousePosition = () => {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  useEffect(() => {
    const updateMousePosition = (ev) => {
      setMousePosition({ 
        x: (ev.clientX / window.innerWidth) * 2 - 1, 
        y: -(ev.clientY / window.innerHeight) * 2 + 1 
      });
    };
    window.addEventListener("mousemove", updateMousePosition);
    return () => window.removeEventListener("mousemove", updateMousePosition);
  }, []);
  return mousePosition;
};

// Hook for scroll progress
const useScrollProgress = () => {
    const [progress, setProgress] = useState(0);
    useEffect(() => {
        const handleScroll = () => {
            const totalScroll = document.documentElement.scrollTop;
            const windowHeight = document.documentElement.scrollHeight - document.documentElement.clientHeight;
            const scroll = `${totalScroll / windowHeight}`;
            setProgress(Number(scroll));
        }
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);
    return progress;
}

/**
 * COMPONENTS
 */

// 1. DEEP SPACE ENVIRONMENT (Advanced Three.js Background)
const DeepSpaceEnvironment = () => {
  const threeStatus = useScript("https://cdnjs.cloudflare.com/ajax/libs/three.js/r128/three.min.js");
  const containerRef = useRef(null);

  useEffect(() => {
    if (threeStatus !== 'ready' || !containerRef.current || !window.THREE) return;

    const THREE = window.THREE;
    // Clear previous scene if any
    while(containerRef.current.firstChild){
      containerRef.current.removeChild(containerRef.current.firstChild);
    }

    const scene = new THREE.Scene();
    

    // LAYER 9: Atmospheric Fog/Haze
    // Increased density slightly for better depth fading
    scene.fog = new THREE.FogExp2(0x000000, 0.03);

    const camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 2000);
    const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true, powerPreference: "high-performance" });
    
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    containerRef.current.appendChild(renderer.domElement);

    // --- HELPER: Gradient Texture Generation ---
    const createGradientTexture = () => {
        const canvas = document.createElement('canvas');
        canvas.width = 512;
        canvas.height = 512;
        const ctx = canvas.getContext('2d');
        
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

    // --- LAYER 1: 3D Planes (Exact Specs) ---
    const layer1Group = new THREE.Group();
    scene.add(layer1Group);

    const planeGeo = new THREE.PlaneGeometry(60, 35);
    const planeMat = new THREE.MeshBasicMaterial({
        map: gradientTex,
        transparent: true,
        opacity: 1,
        side: THREE.DoubleSide,
        depthWrite: false,
        blending: THREE.NormalBlending
    });

    const definedPlanes = [
        { z: -40, speed: 0.3 }, // Far
        { z: -20, speed: 0.6 }, // Mid
        { z: -10, speed: 0.9 }  // Near
    ];

    const planeMeshes = definedPlanes.map(def => {
        const mesh = new THREE.Mesh(planeGeo, planeMat);
        mesh.position.z = def.z;
        mesh.userData = { speed: def.speed, initialY: 0 };
        layer1Group.add(mesh);
        return mesh;
    });

    // --- NEW LAYER: Volumetric Space Dust (Particles) ---
    const particlesGeo = new THREE.BufferGeometry();
    const particleCount = 2000;
    const posArray = new Float32Array(particleCount * 3);
    const scaleArray = new Float32Array(particleCount);

    for(let i = 0; i < particleCount; i++) {
        posArray[i * 3] = (Math.random() - 0.5) * 200; // x
        posArray[i * 3 + 1] = (Math.random() - 0.5) * 100; // y
        posArray[i * 3 + 2] = (Math.random() - 0.5) * 100; // z
        scaleArray[i] = Math.random();
    }
    
    particlesGeo.setAttribute('position', new THREE.BufferAttribute(posArray, 3));
    particlesGeo.setAttribute('aScale', new THREE.BufferAttribute(scaleArray, 1));

    const particlesMat = new THREE.PointsMaterial({
        size: 0.15,
        color: 0x00f5ff,
        transparent: true,
        opacity: 0.4,
        blending: THREE.AdditiveBlending
    });

    const particlesMesh = new THREE.Points(particlesGeo, particlesMat);
    scene.add(particlesMesh);

    // --- NEW LAYER: Floating Geometric Debris ---
    const debrisGroup = new THREE.Group();
    scene.add(debrisGroup);
    const debrisGeo = new THREE.IcosahedronGeometry(1, 0);
    const debrisMat = new THREE.MeshBasicMaterial({ 
        color: 0x00f5ff, 
        wireframe: true, 
        transparent: true, 
        opacity: 0.05 
    });

    const debris = [];
    for(let i=0; i<15; i++) {
        const mesh = new THREE.Mesh(debrisGeo, debrisMat);
        mesh.position.set(
            (Math.random() - 0.5) * 80,
            (Math.random() - 0.5) * 50,
            (Math.random() - 0.5) * 60
        );
        mesh.rotation.set(Math.random() * Math.PI, Math.random() * Math.PI, 0);
        const scale = Math.random() * 2 + 0.5;
        mesh.scale.set(scale, scale, scale);
        debrisGroup.add(mesh);
        debris.push({ 
            mesh, 
            rotSpeedX: (Math.random() - 0.5) * 0.002, 
            rotSpeedY: (Math.random() - 0.5) * 0.002,
            floatSpeed: (Math.random() * 0.005) + 0.001,
            initialY: mesh.position.y
        });
    }

    // --- LAYER 12: Perspective Grid Floor ---
    const gridHelper = new THREE.GridHelper(200, 100, 0x00f5ff, 0x001a20);
    gridHelper.position.y = -10;
    gridHelper.material.transparent = true;
    gridHelper.material.opacity = 0.15;
    scene.add(gridHelper);

    // Ceiling Grid
    const topGrid = gridHelper.clone();
    topGrid.position.y = 15;
    topGrid.material.opacity = 0.05;
    scene.add(topGrid);

    // --- LAYER 2: Perspective Corridors ---
    const lineMaterial = new THREE.LineBasicMaterial({ color: 0x00f5ff, transparent: true, opacity: 0.05 });
    const corridorGeo = new THREE.BufferGeometry();
    const corridorPoints = [];
    
    for (let i = 0; i < 20; i++) {
        corridorPoints.push(-30, -10, -i * 10);
        corridorPoints.push(-30, 15, -i * 10);
        corridorPoints.push(30, -10, -i * 10);
        corridorPoints.push(30, 15, -i * 10);
    }
    corridorGeo.setAttribute('position', new THREE.Float32BufferAttribute(corridorPoints, 3));
    const corridorLines = new THREE.LineSegments(corridorGeo, lineMaterial);
    scene.add(corridorLines);

    // --- LAYER 2 (NEW): Volumetric Light Rays ---
    const createBeamTexture = () => {
        const canvas = document.createElement('canvas');
        canvas.width = 128;
        canvas.height = 512;
        const ctx = canvas.getContext('2d');
        const gradient = ctx.createLinearGradient(0, 0, 0, 512);
        gradient.addColorStop(0, 'rgba(0, 245, 255, 0)');
        gradient.addColorStop(0.5, 'rgba(0, 245, 255, 0.5)');
        gradient.addColorStop(1, 'rgba(0, 245, 255, 0)');
        ctx.fillStyle = gradient;
        ctx.fillRect(0, 0, 128, 512);
        const texture = new THREE.CanvasTexture(canvas);
        texture.needsUpdate = true;
        return texture;
    };
    
    const beamTexture = createBeamTexture();
    const beamGroup = new THREE.Group();
    scene.add(beamGroup);

    const beamGeo = new THREE.PlaneGeometry(10, 50);
    const beamMat = new THREE.MeshBasicMaterial({
        map: beamTexture,
        color: 0x00f5ff,
        transparent: true,
        opacity: 0.08,
        side: THREE.DoubleSide,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
    });

    const rays = [];
    for (let i = 0; i < 3; i++) {
        const ray = new THREE.Mesh(beamGeo, beamMat.clone());
        ray.position.set(15, 10, -10); 
        ray.rotation.z = -Math.PI / 4;
        ray.rotation.y = (Math.PI * 2 / 3) * i;
        beamGroup.add(ray);
        rays.push(ray);
    }

    beamGroup.position.set(20, 10, -20);
    beamGroup.rotation.z = -Math.PI / 6;

    camera.position.z = 10;
    camera.position.y = 0;

    let mouseX = 0;
    let mouseY = 0;

    let animationId;
    const animate = () => {
      animationId = requestAnimationFrame(animate);
      const time = performance.now() * 0.001;
      const scrollY = window.scrollY;

      // 1. MOUSE INTERACTION
      const targetRotationY = mouseX * 0.087; 
      
      planeMeshes.forEach(mesh => {
          mesh.rotation.y += (targetRotationY - mesh.rotation.y) * 0.05;
          const targetY = scrollY * mesh.userData.speed * 0.02; 
          mesh.position.y += (targetY - mesh.position.y) * 0.1;
      });

      // 2. PARTICLES ANIMATION (Slow Drift)
      particlesMesh.rotation.y = time * 0.05;
      particlesMesh.rotation.x = time * 0.02;

      // 3. GEOMETRIC DEBRIS ANIMATION
      debris.forEach(item => {
          item.mesh.rotation.x += item.rotSpeedX;
          item.mesh.rotation.y += item.rotSpeedY;
          // Gentle floating sine wave
          item.mesh.position.y = item.initialY + Math.sin(time + item.mesh.position.x) * 1.5;
      });

      // 4. BEAM ANIMATION
      beamGroup.rotation.y -= 0.002; 
      const pulse = (Math.sin(scrollY * 0.005) + 1) / 2; 
      const targetOpacity = 0.08 + (pulse * 0.07);
      
      rays.forEach(ray => {
          ray.material.opacity += (targetOpacity - ray.material.opacity) * 0.1;
          ray.rotation.x += 0.001;
      });

      // Camera sway
      camera.position.x += (mouseX * 5 - camera.position.x) * 0.05;
      camera.position.y += (-mouseY * 2 - camera.position.y) * 0.05;
      camera.lookAt(0, 0, -50);

      // Environment Animation
      corridorLines.scale.x = 1 + Math.sin(time * 0.5) * 0.05;
      
      renderer.render(scene, camera);
    };
    
    animate();

    const handleResize = () => {
      camera.aspect = window.innerWidth / window.innerHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(window.innerWidth, window.innerHeight);
    };

    const handleMouseMove = (e) => {
        mouseX = (e.clientX / window.innerWidth) * 2 - 1;
        mouseY = -(e.clientY / window.innerHeight) * 2 + 1;
    };

    window.addEventListener('resize', handleResize);
    window.addEventListener('mousemove', handleMouseMove);

    return () => {
      window.removeEventListener('resize', handleResize);
      window.removeEventListener('mousemove', handleMouseMove);
      cancelAnimationFrame(animationId);
      if(containerRef.current && renderer.domElement) {
        // eslint-disable-next-line react-hooks/exhaustive-deps
        containerRef.current.innerHTML = '';
      }
    };
  }, [threeStatus]);

  return <div ref={containerRef} className="fixed inset-0 z-0 pointer-events-none" />;
};

// 2. CUSTOM CURSOR (Enhanced with Trail)
const CustomCursor = () => {
    const cursorRef = useRef(null);
    const [position, setPosition] = useState({ x: -100, y: -100 });

    useEffect(() => {
        const onMouseMove = (e) => {
            setPosition({ x: e.clientX, y: e.clientY });
        };
        window.addEventListener("mousemove", onMouseMove);
        return () => window.removeEventListener("mousemove", onMouseMove);
    }, []);

    return (
        <div 
            ref={cursorRef}
            className="fixed top-0 left-0 w-6 h-6 pointer-events-none z-[100] mix-blend-difference hidden md:block"
            style={{ 
                transform: `translate3d(${position.x - 12}px, ${position.y - 12}px, 0)`,
                transition: 'transform 0.1s cubic-bezier(0.2, 0.8, 0.2, 1)'
            }}
        >
            <div className="absolute inset-0 bg-cyan-400 rounded-full opacity-50 blur-[2px] animate-pulse" />
            <div className="absolute inset-0 border border-white rounded-full scale-125 opacity-40" />
            <div className="absolute top-1/2 left-[-30px] right-[-30px] h-[1px] bg-cyan-400 opacity-20" />
            <div className="absolute left-1/2 top-[-30px] bottom-[-30px] w-[1px] bg-cyan-400 opacity-20" />
        </div>
    );
};

// 3. INTERFERENCE OVERLAY (Layer 11)
const InterferenceOverlay = () => {
    return (
        <div className="fixed inset-0 z-[1] pointer-events-none opacity-[0.03] mix-blend-overlay">
            <div className="w-full h-full bg-[repeating-linear-gradient(45deg,transparent,transparent_2px,#00f5ff_2px,#00f5ff_4px)] animate-pulse" />
        </div>
    );
};

// 4. TRUST BAR
const TrustBar = () => {
    const logos = ["Vertex", "Nova Dynamics", "Apex Systems", "Helios", "Quantum Loop"];
    return (
        <div className="relative z-10 w-full border-b border-white/5 bg-black/40 backdrop-blur-md py-8 overflow-hidden">
            <div className="max-w-[1400px] mx-auto px-6 md:px-12 flex flex-col md:flex-row items-center gap-8 md:gap-16">
                <span className="text-xs font-mono text-cyan-500 whitespace-nowrap tracking-widest">DEPLOYED FOR</span>
                <div className="flex flex-wrap justify-center md:justify-start gap-8 md:gap-16 w-full">
                    {logos.map((logo, i) => (
                        <div 
                            key={i} 
                            className="text-lg font-bold font-sans text-white/30 hover:text-cyan-400/80 hover:scale-105 transition-all duration-500 cursor-default"
                            style={{ animation: `float 4s ease-in-out infinite ${i * 0.5}s` }}
                        >
                            {logo}
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
};

// 5. PRISM CARD (Layer 7: Refraction & Layer 8: Shadows)
const PrismCard = ({ title, icon: Icon, description, stat, index }) => {
    return (
        <div className="group relative w-full h-[340px] perspective-1000">
            <div className="w-full h-full relative preserve-3d transition-all duration-500 ease-out-cubic group-hover:-translate-y-10 group-hover:rotate-x-10 group-hover:rotate-y-5">
                
                {/* Front Face - Enhanced Glassmorphism */}
                <div className="absolute inset-0 bg-[#0a0a0a]/60 border border-white/10 group-hover:border-cyan-500/30 backface-hidden p-8 flex flex-col justify-between transition-colors duration-500 backdrop-blur-xl backdrop-brightness-125">
                    <div className="absolute top-0 right-0 p-4 opacity-30 group-hover:opacity-100 transition-opacity">
                        <div className="text-[10px] font-mono text-cyan-500">0{index + 1}</div>
                    </div>
                    
                    <div className="transform transition-transform duration-500 group-hover:-translate-y-2">
                        <div className="mb-6 text-cyan-400 p-3 bg-cyan-900/20 rounded-lg w-fit">
                            <Icon strokeWidth={1.5} size={28} />
                        </div>
                        <h3 className="text-2xl font-semibold text-[#f5f5f5] mb-3 tracking-tight">{title}</h3>
                        <p className="text-gray-400 text-sm leading-relaxed">{description}</p>
                    </div>

                    <div className="pt-6 border-t border-white/10 flex justify-between items-center relative overflow-hidden">
                        <div className="group-hover:translate-y-10 transition-transform duration-300">
                            <div className="text-xs font-mono text-gray-500 mb-1">IMPACT METRIC</div>
                            <div className="text-lg font-mono text-emerald-400 font-medium">{stat}</div>
                        </div>
                        
                        <div className="absolute inset-0 flex items-center justify-center translate-y-12 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-300 delay-75">
                             <span className="text-sm font-semibold text-white flex items-center gap-2">
                                Learn More <ChevronRight size={14} className="text-cyan-400" />
                             </span>
                        </div>
                    </div>

                    {/* Corner Brackets */}
                    <div className="absolute top-0 left-0 w-2 h-2 border-t border-l border-white/20 group-hover:border-cyan-400/50 transition-colors" />
                    <div className="absolute top-0 right-0 w-2 h-2 border-t border-r border-white/20 group-hover:border-cyan-400/50 transition-colors" />
                    <div className="absolute bottom-0 left-0 w-2 h-2 border-b border-l border-white/20 group-hover:border-cyan-400/50 transition-colors" />
                    <div className="absolute bottom-0 right-0 w-2 h-2 border-b border-r border-white/20 group-hover:border-cyan-400/50 transition-colors" />
                </div>

                {/* Right Face (Depth) */}
                <div className="absolute right-0 top-0 w-[40px] h-full bg-[#050505]/80 border-r border-y border-white/5 origin-right transform rotate-y-90 translate-x-[40px] backdrop-blur-md" />
                
                {/* Bottom Face (Depth) */}
                <div className="absolute bottom-0 left-0 w-full h-[40px] bg-[#020202]/80 border-b border-x border-white/5 origin-bottom transform rotate-x-90 translate-y-[40px] backdrop-blur-md" />
                
                {/* Hover Shadow (Layer 8) */}
                <div className="absolute -bottom-16 left-4 right-4 h-16 bg-cyan-500/10 blur-[40px] rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
            </div>
        </div>
    );
};

// 6. TESTIMONIAL CAROUSEL
const TestimonialCarousel = () => {
    return (
        <div className="w-full py-20 relative z-10 border-t border-white/5 bg-gradient-to-b from-black/50 to-[#050505]/50 backdrop-blur-sm">
            <div className="max-w-4xl mx-auto px-6 text-center">
                <div className="inline-flex items-center gap-2 mb-8 text-yellow-500/80">
                    <Star size={14} fill="currentColor" />
                    <Star size={14} fill="currentColor" />
                    <Star size={14} fill="currentColor" />
                    <Star size={14} fill="currentColor" />
                    <Star size={14} fill="currentColor" />
                </div>
                <h3 className="text-2xl md:text-3xl font-light text-[#f5f5f5] mb-6 leading-relaxed">
                    "We reduced our customer support response time by <span className="text-emerald-400 font-mono">87%</span> in just two weeks. The implementation was flawless."
                </h3>
                <div className="flex flex-col items-center gap-2">
                    <div className="font-semibold text-white">Sarah Chen</div>
                    <div className="text-sm text-gray-500">CTO, E-commerce Giants Inc.</div>
                </div>
            </div>
        </div>
    );
};

// 7. HOLOGRAPHIC CALENDAR (Layer 7: Refraction)
const HoloCalendar = () => {
    return (
        <div className="relative w-full max-w-2xl mx-auto perspective-1000 mt-12">
            <div className="relative transform rotate-x-12 rotate-y-[-8deg] preserve-3d transition-transform duration-700 hover:rotate-x-0 hover:rotate-y-0 group">
                {/* Main Glass Panel */}
                <div className="bg-[#0a0a0a]/80 backdrop-blur-2xl backdrop-brightness-150 border border-white/10 p-8 shadow-2xl relative rounded-sm">
                    {/* Header */}
                    <div className="flex justify-between items-center mb-8 border-b border-white/10 pb-4">
                        <div className="text-sm font-semibold text-white">Schedule Strategy Call</div>
                        <div className="flex gap-4 text-xs font-mono">
                            <span className="text-cyan-500">OCT 2026</span>
                            <div className="flex gap-2 text-gray-600">
                                <span className="hover:text-white cursor-pointer transition-colors">&lt;</span>
                                <span className="hover:text-white cursor-pointer transition-colors">&gt;</span>
                            </div>
                        </div>
                    </div>

                    {/* Grid */}
                    <div className="grid grid-cols-7 gap-3 mb-6">
                        {['S','M','T','W','T','F','S'].map((d, i) => (
                            <div key={i} className="text-center text-[10px] text-gray-600 font-mono mb-1">{d}</div>
                        ))}
                        {Array.from({length: 31}).map((_, i) => {
                            const active = i === 14; 
                            const past = i < 10;
                            return (
                                <div 
                                    key={i} 
                                    className={`
                                        relative h-10 flex items-center justify-center rounded-sm transition-all duration-300
                                        ${active 
                                            ? 'bg-cyan-500 text-black font-bold shadow-[0_0_15px_rgba(0,245,255,0.4)] transform -translate-y-1 scale-110 z-10' 
                                            : past 
                                                ? 'text-gray-800 cursor-not-allowed'
                                                : 'text-gray-400 hover:bg-white/10 hover:text-white cursor-pointer hover:-translate-y-1'
                                        }
                                    `}
                                >
                                    <span className="text-sm font-mono">{i + 1}</span>
                                </div>
                            )
                        })}
                    </div>

                    <div className="text-center text-xs text-gray-500 border-t border-white/10 pt-4">
                        All meetings via Zoom. Confirmation instant.
                    </div>

                    {/* Decorative Tech Lines */}
                    <div className="absolute -left-px top-10 w-1 h-8 bg-cyan-500/50" />
                    <div className="absolute -right-px bottom-10 w-1 h-8 bg-cyan-500/50" />
                </div>

                {/* Depth Layer behind */}
                <div className="absolute inset-0 bg-cyan-500/5 transform translate-z-[-20px] border border-cyan-500/10 rounded-sm" />
            </div>
        </div>
    );
};

// 8. 3D HERO TEXT
const HeroText3D = () => {
    const mouse = useMousePosition();
    
    return (
        <div className="perspective-1000 mb-8 md:mb-12">
            <h1 
                className="text-[60px] md:text-[100px] font-bold text-[#f5f5f5] leading-none tracking-tight preserve-3d transition-transform duration-100 ease-out"
                style={{
                    transform: `rotateX(${mouse.y * 3}deg) rotateY(${mouse.x * 3}deg)`,
                    textShadow: `
                        0 1px 0 #333,
                        0 2px 0 #2a2a2a,
                        0 3px 0 #222,
                        0 4px 0 #1a1a1a,
                        0 10px 20px rgba(0,0,0,0.5)
                    `
                }}
            >
                AUTOMATE
            </h1>
        </div>
    );
};


// 9. MAIN APP COMPONENT
const App = () => {
  const [mounted, setMounted] = useState(false);
  const scrollProgress = useScrollProgress();
  
  useEffect(() => {
    setMounted(true);
  }, []);

  return (
    <div className={`min-h-screen bg-[#000000] text-[#f5f5f5] selection:bg-cyan-500/30 selection:text-white overflow-x-hidden font-sans opacity-0 transition-opacity duration-1000 ${mounted ? 'opacity-100' : ''}`}>
      {/* Styles */}
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600&family=IBM+Plex+Mono:wght@400;500;600&display=swap');
        
        body { background-color: #000; cursor: none; }
        .font-sans { font-family: 'Inter', sans-serif; }
        .font-mono { font-family: 'IBM Plex Mono', monospace; }
        .perspective-1000 { perspective: 1000px; }
        .preserve-3d { transform-style: preserve-3d; }
        .backface-hidden { backface-visibility: hidden; }
        .ease-out-cubic { transition-timing-function: cubic-bezier(0.215, 0.61, 0.355, 1); }
        
        @keyframes float {
            0%, 100% { transform: translateY(0); }
            50% { transform: translateY(-5px); }
        }
        
        /* Scanline Animation */
        @keyframes scanline {
            0% { transform: translateY(-100vh); }
            100% { transform: translateY(100vh); }
        }
        .scan-beam {
            position: fixed;
            top: 0;
            left: 0;
            width: 100%;
            height: 1px;
            background: rgba(0, 245, 255, 0.2);
            box-shadow: 0 0 15px rgba(0, 245, 255, 0.3);
            animation: scanline 8s linear infinite;
            pointer-events: none;
            z-index: 21;
        }
      `}</style>

      {/* PROGRESS BAR */}
      <div className="fixed top-0 left-0 h-[2px] bg-cyan-500 z-[60]" style={{ width: `${scrollProgress * 100}%` }} />

      <DeepSpaceEnvironment />
      <InterferenceOverlay />
      <CustomCursor />
      <div className="scan-beam" />

      {/* HEADER UI */}
      <div className="fixed top-0 w-full z-50 px-8 py-6 flex justify-between items-start pointer-events-none mix-blend-difference">
          <div className="text-xl font-bold tracking-tight text-white pointer-events-auto cursor-pointer">NEXUS</div>
          <div className="text-right">
              <div className="flex items-center gap-2 justify-end mb-1">
                <div className="w-1.5 h-1.5 bg-emerald-500 rounded-full animate-pulse" />
                <span className="text-[10px] font-mono text-white/60">SYSTEM STATUS: ONLINE v2.0.4</span>
              </div>
          </div>
      </div>

      {/* CORNER BRACKETS */}
      <div className="fixed top-6 left-6 w-3 h-3 border-t border-l border-white/30 z-40" />
      <div className="fixed top-6 right-6 w-3 h-3 border-t border-r border-white/30 z-40" />
      <div className="fixed bottom-6 left-6 w-3 h-3 border-b border-l border-white/30 z-40" />
      <div className="fixed bottom-6 right-6 w-3 h-3 border-b border-r border-white/30 z-40" />

      {/* HERO SECTION */}
      <section className="relative h-screen flex flex-col items-center justify-center z-10 pt-10">
        <div className="text-center px-6">
            <HeroText3D />
            
            <h2 className="max-w-xl mx-auto text-xl md:text-2xl text-gray-300 font-light mb-6 leading-relaxed mix-blend-screen">
                Stop managing. Start scaling. <br/>
                AI automation that runs your business 24/7.
            </h2>

            <div className="flex items-center justify-center gap-2 text-sm text-gray-500 mb-10 font-mono">
                <CheckCircle size={14} className="text-emerald-500" />
                <span>Trusted by 147+ businesses</span>
            </div>

            <button className="group relative px-10 py-4 bg-[#f5f5f5] text-black font-semibold tracking-wide transition-all duration-300 hover:bg-cyan-400 hover:scale-105 hover:shadow-[0_0_30px_rgba(0,245,255,0.4)] rounded-sm overflow-visible">
                <span className="relative z-10 flex items-center gap-2">
                    INITIATE SEQUENCE
                </span>
                {/* Tooltip */}
                <div className="absolute -top-12 left-1/2 -translate-x-1/2 bg-[#1a1a1a] border border-white/10 text-white text-xs py-1.5 px-3 rounded opacity-0 group-hover:opacity-100 transition-all duration-300 whitespace-nowrap transform translate-y-2 group-hover:translate-y-0">
                    See how it works
                </div>
            </button>
        </div>

        {/* Scroll Indicator */}
        <div className="absolute bottom-12 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 opacity-50">
            <span className="text-[10px] font-mono tracking-widest">SCROLL</span>
            <div className="w-[1px] h-12 bg-gradient-to-b from-cyan-500 to-transparent" />
        </div>
      </section>

      {/* TRUST BAR */}
      <TrustBar />

      {/* SERVICES SECTION */}
      <section className="relative py-32 z-10">
          <div className="max-w-[1400px] mx-auto px-6 md:px-12">
            <div className="flex flex-col md:flex-row items-end justify-between mb-24 border-b border-white/10 pb-8 gap-4">
                <div>
                    <h2 className="text-3xl md:text-4xl font-semibold mb-2 text-[#f5f5f5]">Our Solutions</h2>
                    <div className="text-sm font-mono text-cyan-500">OPTIMIZED FOR SCALE</div>
                </div>
                <div className="text-gray-400 text-sm max-w-xs leading-relaxed">
                    Practical AI systems that solve real business problems. Built for ROI, not hype.
                </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-12">
                <PrismCard 
                    index={0}
                    icon={Cpu}
                    title="Workflow Automation"
                    description="Connect your CRM, Email, and Project Management into one fluid system."
                    stat="Save 15h/week"
                />
                <div className="md:mt-24"> 
                    <PrismCard 
                        index={1}
                        icon={Users}
                        title="Client Acquisition AI"
                        description="Agents that research, write, and book meetings. Never miss a lead."
                        stat="+45% Responses"
                    />
                </div>
                <div className="md:mt-48"> 
                    <PrismCard 
                        index={2}
                        icon={BarChart3}
                        title="Revenue Forecasting"
                        description="Predict future cash flow with 94% accuracy based on historical data."
                        stat="94% Accuracy"
                    />
                </div>
            </div>
          </div>
      </section>

      {/* TESTIMONIALS */}
      <TestimonialCarousel />

      {/* BOOKING SECTION */}
      <section className="relative py-32 min-h-screen flex flex-col items-center justify-center z-10 overflow-hidden">
          <div className="max-w-4xl mx-auto px-6 w-full text-center">
              <div className="mb-12">
                  <h2 className="text-4xl md:text-5xl font-semibold mb-6 text-[#f5f5f5]">Schedule Your Strategy Call</h2>
                  <p className="text-xl text-gray-400 font-light mb-8">
                      30 minutes to map your automation roadmap. <br/>
                      100% no-obligation.
                  </p>
                  
                  <div className="flex flex-wrap justify-center gap-4 md:gap-8 text-sm text-gray-400">
                      <div className="flex items-center gap-2">
                          <CheckCircle size={16} className="text-emerald-500" />
                          <span>30-Minute Consult</span>
                      </div>
                      <div className="flex items-center gap-2">
                          <CheckCircle size={16} className="text-emerald-500" />
                          <span>Custom Plan</span>
                      </div>
                      <div className="flex items-center gap-2">
                          <CheckCircle size={16} className="text-emerald-500" />
                          <span>ROI Projection</span>
                      </div>
                  </div>
              </div>

              <HoloCalendar />

              <div className="mt-16 flex justify-center gap-8 text-xs font-mono text-gray-600">
                  <div className="flex items-center gap-2">
                      <Lock size={12} className="text-cyan-500" />
                      SECURE CONNECTION
                  </div>
                  <div className="flex items-center gap-2">
                      <Clock size={12} className="text-cyan-500" />
                      RESPONSE TIME: &lt;2 MIN
                  </div>
              </div>
          </div>
      </section>

      {/* FOOTER */}
      <footer className="py-12 border-t border-white/10 relative z-10 bg-black text-sm">
          <div className="max-w-[1400px] mx-auto px-6 md:px-12 flex flex-col md:flex-row justify-between items-center gap-6">
              <div className="text-gray-500">© 2026 NEXUS AUTOMATION</div>
              <div className="flex gap-8 text-gray-400">
                  <a href="#" className="hover:text-white transition-colors">Solutions</a>
                  <a href="#" className="hover:text-white transition-colors">Pricing</a>
                  <a href="#" className="hover:text-white transition-colors">Book Demo</a>
              </div>
              <div className="flex items-center gap-2 text-xs font-mono text-gray-600">
                  <div className="w-1.5 h-1.5 bg-green-500 rounded-full" />
                  147+ BUSINESSES AUTOMATED
              </div>
          </div>
      </footer>
    </div>
  );
};

export default App;