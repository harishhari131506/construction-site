import { useState, useEffect, useRef } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import * as THREE from 'three';

// Advanced 3D Background with Scroll-Driven Animations
export const AdvancedBackground = () => {
    const groupRef = useRef<THREE.Group>(null);
    const particlesRef = useRef<THREE.Points>(null);
    const buildingsRef = useRef<(THREE.Mesh | null)[]>([]);
    const gridRef = useRef<THREE.GridHelper>(null);
    const { camera } = useThree();

    const [scrollY, setScrollY] = useState(0);

    useEffect(() => {
        const handleScroll = () => {
            setScrollY(window.scrollY);
        };
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    useFrame((state) => {
        const time = state.clock.getElapsedTime();
        const scroll = scrollY * 0.001;

        // Camera movement based on scroll
        camera.position.z = 30 - scroll * 5;
        camera.position.y = scroll * 3;
        camera.rotation.x = -scroll * 0.1;

        // Rotate entire scene
        if (groupRef.current) {
            groupRef.current.rotation.y = time * 0.03 + scroll * 0.2;
        }

        // Animate particles with scroll influence
        if (particlesRef.current) {
            particlesRef.current.rotation.y = time * 0.08;
            particlesRef.current.rotation.x = Math.sin(time * 0.15) * 0.1 + scroll * 0.05;
            const positions = particlesRef.current.geometry.attributes.position.array as Float32Array;
            for (let i = 0; i < positions.length; i += 3) {
                positions[i + 1] += Math.sin(time + i) * 0.002;
            }
            particlesRef.current.geometry.attributes.position.needsUpdate = true;
        }

        // Buildings grow and pulse
        buildingsRef.current.forEach((building, i) => {
            if (building) {
                const offset = i * 0.5;
                const growthFactor = Math.min(1, scroll * 0.5 + 0.3);
                building.scale.y = growthFactor + Math.sin(time * 0.3 + offset) * 0.05;
                building.position.y = -5 + (growthFactor - 0.3) * 2;

                // Pulse effect
                const material = building.material as THREE.MeshStandardMaterial;
                material.emissiveIntensity = 0.3 + Math.sin(time * 2 + offset) * 0.2;
            }
        });

        // Animate grid
        if (gridRef.current) {
            gridRef.current.position.y = -10 + Math.sin(time * 0.5) * 0.2;
        }
    });

    // Enhanced particle system
    const particleCount = 2000;
    const positions = new Float32Array(particleCount * 3);
    const sizes = new Float32Array(particleCount);

    for (let i = 0; i < particleCount; i++) {
        positions[i * 3] = (Math.random() - 0.5) * 60;
        positions[i * 3 + 1] = (Math.random() - 0.5) * 60;
        positions[i * 3 + 2] = (Math.random() - 0.5) * 60;
        sizes[i] = Math.random() * 0.15;
    }

    // Building configurations
    const buildings = [
        { pos: [0, -5, 0], scale: [2.5, 6, 2.5], color: '#ffffff' },
        { pos: [-10, -5, -8], scale: [2, 5, 2], color: '#e0e0e0' },
        { pos: [10, -5, -8], scale: [2, 7, 2], color: '#d0d0d0' },
        { pos: [-6, -5, -15], scale: [1.8, 8, 1.8], color: '#c0c0c0' },
        { pos: [6, -5, -15], scale: [1.8, 6.5, 1.8], color: '#b0b0b0' },
        { pos: [0, -5, -20], scale: [2.2, 9, 2.2], color: '#a0a0a0' },
    ];

    return (
        <>
            <color attach="background" args={['#000000']} />
            <fog attach="fog" args={['#000000', 25, 70]} />

            {/* Lighting setup */}
            <ambientLight intensity={0.15} />
            <directionalLight position={[15, 15, 10]} intensity={1.2} color="#ffffff" castShadow />
            <pointLight position={[-15, 5, -10]} intensity={0.6} color="#ffffff" />
            <spotLight position={[0, 20, 0]} angle={0.3} penumbra={1} intensity={0.5} color="#ffffff" />

            <group ref={groupRef}>
                {/* Advanced Particle System */}
                <points ref={particlesRef}>
                    <bufferGeometry>
                        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
                        <bufferAttribute attach="attributes-size" args={[sizes, 1]} />
                    </bufferGeometry>
                    <pointsMaterial
                        size={0.08}
                        color="#ffffff"
                        transparent
                        opacity={0.7}
                        sizeAttenuation
                        blending={THREE.AdditiveBlending}
                        depthWrite={false}
                    />
                </points>

                {/* Architectural Buildings */}
                {buildings.map((building, i) => (
                    <group key={i} position={building.pos as [number, number, number]}>
                        {/* Wireframe overlay */}
                        <mesh>
                            <boxGeometry args={building.scale as [number, number, number]} />
                            <meshBasicMaterial
                                color="#ffffff"
                                wireframe
                                opacity={0.15}
                                transparent
                            />
                        </mesh>

                        {/* Solid building with metallic finish */}
                        <mesh
                            castShadow
                            receiveShadow
                            ref={(el) => (buildingsRef.current[i] = el)}
                        >
                            <boxGeometry
                                args={[
                                    building.scale[0] * 0.95,
                                    building.scale[1] * 0.95,
                                    building.scale[2] * 0.95,
                                ] as [number, number, number]}
                            />
                            <meshStandardMaterial
                                color={building.color}
                                roughness={0.2}
                                metalness={0.9}
                                emissive="#ffffff"
                                emissiveIntensity={0.3}
                            />
                        </mesh>

                        {/* Top accent - glowing cap */}
                        <mesh position={[0, building.scale[1] / 2 + 0.3, 0]}>
                            <boxGeometry
                                args={[
                                    building.scale[0] * 1.1,
                                    0.5,
                                    building.scale[2] * 1.1,
                                ] as [number, number, number]}
                            />
                            <meshStandardMaterial
                                color="#ffffff"
                                emissive="#ffffff"
                                emissiveIntensity={0.8}
                                roughness={0.1}
                                metalness={1}
                            />
                        </mesh>

                        {/* Window lights - scattered points */}
                        {Array.from({ length: 20 }).map((_, j) => (
                            <mesh
                                key={j}
                                position={[
                                    (Math.random() - 0.5) * building.scale[0] * 0.8,
                                    (Math.random() - 0.5) * building.scale[1] * 0.8,
                                    building.scale[2] * 0.48,
                                ]}
                            >
                                <boxGeometry args={[0.15, 0.2, 0.05]} />
                                <meshBasicMaterial
                                    color="#ffffff"
                                    transparent
                                    opacity={Math.random() * 0.6 + 0.4}
                                />
                            </mesh>
                        ))}
                    </group>
                ))}

                {/* Dynamic Grid */}
                <gridHelper
                    ref={gridRef}
                    args={[80, 40, '#ffffff', '#333333']}
                    position={[0, -10, 0]}
                />

                {/* Abstract floating geometry */}
                {Array.from({ length: 5 }).map((_, i) => (
                    <mesh
                        key={i}
                        position={[
                            Math.sin(i * 2) * 15,
                            Math.cos(i * 3) * 10,
                            -25 - i * 5,
                        ]}
                        rotation={[i * 0.5, i * 0.3, i * 0.7]}
                    >
                        <octahedronGeometry args={[0.5 + i * 0.2, 0]} />
                        <meshStandardMaterial
                            color="#ffffff"
                            wireframe
                            transparent
                            opacity={0.2}
                        />
                    </mesh>
                ))}
            </group>
        </>
    );
};

export const ServicesContent = ({ scrollProgress = 0 }: { scrollProgress: number }) => {
    return (
        <>
            {/* HERO SECTION */}
            <section className="h-screen flex flex-col justify-center items-center px-6 text-center relative overflow-hidden pointer-events-none">
                <div
                    className="relative"
                    style={{
                        transform: `scale(${1 + scrollProgress * 0.5})`,
                        opacity: Math.max(0, 1 - scrollProgress * 2),
                    }}
                >
                    <h1 className="text-5xl md:text-7xl font-light tracking-wider mb-2">
                        {['O', 'U', 'R'].map((letter, i) => (
                            <span
                                key={i}
                                className="inline-block"
                                style={{
                                    transform: `translateY(${scrollProgress * -30}px)`,
                                    opacity: 1 - scrollProgress * 2,
                                }}
                            >
                                {letter}
                            </span>
                        ))}
                    </h1>
                    <h1 className="text-6xl md:text-8xl font-bold tracking-tight">
                        {['S', 'E', 'R', 'V', 'I', 'C', 'E', 'S'].map((letter, i) => (
                            <span
                                key={i}
                                className="inline-block bg-gradient-to-b from-white via-gray-300 to-white bg-clip-text text-transparent"
                                style={{
                                    transform: `translateY(${scrollProgress * 30}px)`,
                                    opacity: 1 - scrollProgress * 2,
                                }}
                            >
                                {letter}
                            </span>
                        ))}
                    </h1>
                </div>

                <p
                    className="mt-8 text-xl md:text-2xl font-light tracking-wide max-w-3xl text-gray-300"
                    style={{ opacity: Math.max(0, 1 - scrollProgress * 4) }}
                >
                    Building the future with precision, innovation, and unwavering passion.
                </p>

                <div className="absolute bottom-16 flex flex-col items-center gap-4">
                    <div className="text-xs tracking-[0.3em] uppercase text-white/40">Scroll to Explore</div>
                    <div className="w-[1px] h-20 bg-gradient-to-b from-white to-transparent animate-pulse" />
                </div>

                {/* Floating Stats */}
                <div
                    className="absolute top-1/4 left-10 opacity-20 hover:opacity-100 transition-all duration-500"
                    style={{ transform: `translateY(${scrollProgress * 80}px)` }}
                >
                    <div className="text-7xl font-bold text-white font-mono tracking-tighter">200+</div>
                    <div className="text-xs tracking-[0.3em] text-gray-400">PROJECTS</div>
                </div>

                <div
                    className="absolute top-1/3 right-10 text-right opacity-20 hover:opacity-100 transition-all duration-500"
                    style={{ transform: `translateY(${scrollProgress * -80}px)` }}
                >
                    <div className="text-7xl font-bold text-white font-mono tracking-tighter">15+</div>
                    <div className="text-xs tracking-[0.3em] text-gray-400">YEARS</div>
                </div>
            </section>

            {/* SERVICE CARDS - Staggered Reveal */}
            {[
                {
                    num: '01',
                    tag: 'FOUNDATION',
                    title: 'Design & Planning',
                    desc: 'Comprehensive consultation and architectural design that transforms your vision into detailed, functional blueprints.',
                    tags: ['ARCHITECTURE', 'BLUEPRINTS', '3D MODELING', 'CONSULTATION']
                },
                {
                    num: '02',
                    tag: 'EXECUTION',
                    title: 'Construction Management',
                    desc: 'Precision execution from groundbreaking to finishing touches, maintaining the highest quality standards.',
                    tags: ['SITE MANAGEMENT', 'QUALITY CONTROL', 'SAFETY', 'LOGISTICS']
                },
                {
                    num: '03',
                    tag: 'REFINEMENT',
                    title: 'Interior Finishes',
                    desc: 'Premium materials and meticulous attention to detail in flooring, cabinetry, and fixtures.',
                    tags: ['MATERIALS', 'FIXTURES', 'FINISHES', 'DETAILS']
                },
                {
                    num: '04',
                    tag: 'EXPANSION',
                    title: 'Real Estate Development',
                    desc: 'Strategic property development and end-to-end project management across residential and commercial sectors.',
                    tags: ['DEVELOPMENT', 'INVESTMENT', 'STRATEGY', 'MANAGEMENT']
                }
            ].map((service, i) => (
                <section
                    key={i}
                    className="min-h-screen flex items-center px-6 md:px-20 py-20 relative pointer-events-auto"
                    style={{
                        justifyContent: i % 2 === 0 ? 'flex-start' : 'flex-end'
                    }}
                >
                    <div
                        className="md:w-1/2 max-w-2xl relative group"
                        style={{
                            transform: `translateY(${Math.max(0, 100 - scrollProgress * 800 + i * 100)}px)`,
                            opacity: Math.min(1, scrollProgress * 5 - i * 0.5)
                        }}
                    >
                        <div className="relative p-12 md:p-16 border border-white/10 bg-black/40 backdrop-blur-xl hover:border-white/30 hover:bg-black/60 transition-all duration-700 group-hover:shadow-2xl group-hover:shadow-white/10">
                            {/* Corner accents */}
                            <div className="absolute top-0 left-0 w-8 h-8 border-t-2 border-l-2 border-white/40" />
                            <div className="absolute top-0 right-0 w-8 h-8 border-t-2 border-r-2 border-white/40" />
                            <div className="absolute bottom-0 left-0 w-8 h-8 border-b-2 border-l-2 border-white/40" />
                            <div className="absolute bottom-0 right-0 w-8 h-8 border-b-2 border-r-2 border-white/40" />

                            <div className="flex items-center gap-4 mb-6">
                                <span className="text-8xl font-bold text-white/10 font-mono leading-none">{service.num}</span>
                                <span className="text-white/60 tracking-[0.4em] text-xs uppercase font-bold">{service.tag}</span>
                            </div>

                            <h2 className="text-5xl md:text-6xl font-light mb-6 leading-tight tracking-tight">
                                {service.title}
                            </h2>

                            <div className="w-24 h-[1px] bg-gradient-to-r from-white to-transparent mb-8" />

                            <p className="text-lg leading-relaxed text-gray-400 mb-8">
                                {service.desc}
                            </p>

                            <div className="flex flex-wrap gap-3 text-xs font-mono">
                                {service.tags.map((tag, j) => (
                                    <span
                                        key={j}
                                        className="px-4 py-2 border border-white/20 text-white/60 hover:bg-white/10 hover:text-white transition-all cursor-default"
                                    >
                                        {tag}
                                    </span>
                                ))}
                            </div>
                        </div>
                    </div>
                </section>
            ))}

            {/* CTA SECTION */}
            <section className="min-h-screen flex flex-col items-center justify-center text-center px-6 relative pointer-events-auto">
                <h2 className="text-7xl md:text-9xl font-light mb-8 leading-none tracking-tighter">
                    <span className="block mb-4">Ready to</span>
                    <span className="block font-bold bg-gradient-to-r from-white via-gray-200 to-white bg-clip-text text-transparent">
                        Build?
                    </span>
                </h2>

                <p className="text-xl text-gray-400 mb-16 max-w-2xl">
                    Transform your vision into reality with precision and innovation
                </p>

                <button className="group relative px-16 py-6 bg-white text-black text-lg font-bold tracking-[0.2em] uppercase overflow-hidden hover:scale-105 transition-all duration-500">
                    <span className="relative z-10">Start Your Project</span>
                    <div className="absolute inset-0 bg-black translate-y-full group-hover:translate-y-0 transition-transform duration-500" />
                    <span className="absolute inset-0 flex items-center justify-center text-white opacity-0 group-hover:opacity-100 transition-opacity duration-500 z-20">
                        LET'S GO →
                    </span>
                </button>

                <footer className="mt-32 text-white/20 text-xs tracking-[0.3em] uppercase">
                    <div className="flex items-center justify-center gap-6 mb-4">
                        <span>CHENNAI</span>
                        <span>•</span>
                        <span>EST. 2011</span>
                        <span>•</span>
                        <span>ISO CERTIFIED</span>
                    </div>
                    <div>THE REAL DEAL © 2026</div>
                </footer>
            </section>
        </>
    );
}

const ServicesPage = () => {
    const [scrollProgress, setScrollProgress] = useState(0);
    const [cursorPos, setCursorPos] = useState({ x: 0, y: 0 });

    useEffect(() => {
        const handleScroll = () => {
            const progress = window.scrollY / (document.documentElement.scrollHeight - window.innerHeight);
            setScrollProgress(progress);
        };

        const handleMouseMove = (e: MouseEvent) => {
            setCursorPos({
                x: (e.clientX / window.innerWidth) * 2 - 1,
                y: -(e.clientY / window.innerHeight) * 2 + 1
            });
        };

        window.addEventListener('scroll', handleScroll);
        window.addEventListener('mousemove', handleMouseMove);

        return () => {
            window.removeEventListener('scroll', handleScroll);
            window.removeEventListener('mousemove', handleMouseMove);
        };
    }, []);

    return (
        <div className="w-full min-h-screen text-white font-sans bg-black">
            {/* 3D Background Canvas */}
            <div className="fixed inset-0 z-0">
                <Canvas shadows dpr={[1, 2]} gl={{ antialias: true, alpha: false }}>
                    <AdvancedBackground />
                </Canvas>
            </div>

            {/* Vignette overlay */}
            <div className="fixed inset-0 z-[1] pointer-events-none bg-radial-gradient opacity-60"
                style={{
                    background: 'radial-gradient(circle at center, transparent 0%, rgba(0,0,0,0.8) 100%)'
                }}
            />

            {/* Grain texture overlay */}
            <div className="fixed inset-0 z-[2] pointer-events-none opacity-[0.03] mix-blend-overlay"
                style={{
                    backgroundImage: 'url("data:image/svg+xml,%3Csvg viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg"%3E%3Cfilter id="noise"%3E%3CfeTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves="4" /%3E%3C/filter%3E%3Crect width="100%" height="100%" filter="url(%23noise)" /%3E%3C/svg%3E")',
                    backgroundRepeat: 'repeat'
                }}
            />

            {/* Custom Cursor */}
            <div
                className="fixed w-8 h-8 border border-white rounded-full pointer-events-none z-[60] mix-blend-difference transition-all duration-200 ease-out"
                style={{
                    left: `${(cursorPos.x + 1) * 50}%`,
                    top: `${(-cursorPos.y + 1) * 50}%`,
                    transform: 'translate(-50%, -50%) scale(1)',
                }}
            />

            {/* Scroll Progress */}
            <div className="fixed top-0 left-0 w-1 h-screen bg-white/10 z-[55]">
                <div
                    className="w-full bg-white transition-all duration-300"
                    style={{ height: `${scrollProgress * 100}%` }}
                />
            </div>

            <div className="relative z-10">
                <ServicesContent scrollProgress={scrollProgress} />
            </div>

            <style>{`
        .perspective-1000 {
          perspective: 1000px;
        }
      `}</style>
        </div>
    );
};

export default ServicesPage;