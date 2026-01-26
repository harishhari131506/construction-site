import { useRef, useMemo, useEffect } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { ScrollControls, Scroll, useScroll, Stars, Environment, Sparkles, MeshDistortMaterial } from '@react-three/drei';
import * as THREE from 'three';
import { EffectComposer, Bloom, Noise, Vignette } from '@react-three/postprocessing';

const GOLD_COLOR = new THREE.Color("#C9A050");
const STEEL_BLUE = new THREE.Color("#4682B4");
const COPPER = new THREE.Color("#B87333");

// Advanced Building with Growth Animation
interface BuildingProps {
    position: [number, number, number];
    scale?: [number, number, number];
    triggerRange?: [number, number];
    type?: 'tower' | 'wide';
    delay?: number;
}

const Building = ({ position, scale = [1, 1, 1], triggerRange = [0, 1], type = 'tower', delay = 0 }: BuildingProps) => {
    const group = useRef<THREE.Group>(null);
    const wireframeRef = useRef<THREE.Mesh>(null);
    const solidRef = useRef<THREE.Mesh>(null);
    const windowsRef = useRef<THREE.Mesh>(null);
    const scroll = useScroll();

    useFrame((state, delta) => {
        if (!group.current) return;

        const scrollOffset = scroll.offset;
        const [start, end] = triggerRange;

        let progress = (scrollOffset - start) / (end - start);
        progress = THREE.MathUtils.clamp(progress, 0, 1);

        // Smooth eased growth
        const easedProgress = 1 - Math.pow(1 - progress, 3);

        // Vertical growth animation
        group.current.scale.y = THREE.MathUtils.lerp(
            group.current.scale.y,
            scale[1] * easedProgress,
            delta * 3
        );
        group.current.scale.x = scale[0];
        group.current.scale.z = scale[2];

        // Material transitions
        if (solidRef.current) {
            const solidOpacity = THREE.MathUtils.smoothstep(progress, 0.4, 1.0);
            const material = solidRef.current.material as THREE.MeshStandardMaterial;
            material.opacity = THREE.MathUtils.lerp(
                material.opacity,
                solidOpacity,
                delta * 2
            );
        }

        if (wireframeRef.current) {
            const material = wireframeRef.current.material as THREE.MeshBasicMaterial;
            material.opacity = THREE.MathUtils.lerp(
                material.opacity,
                0.3 - progress * 0.2,
                delta * 2
            );
        }

        // Glowing windows effect
        if (windowsRef.current && progress > 0.5) {
            const glowIntensity = Math.sin(state.clock.elapsedTime * 2 + delay) * 0.3 + 0.7;
            const material = windowsRef.current.material as THREE.MeshStandardMaterial;
            material.emissiveIntensity = glowIntensity * progress;
        }

        // Subtle floating animation when fully built
        if (progress > 0.9) {
            group.current.position.y = position[1] + Math.sin(state.clock.elapsedTime * 0.5 + delay) * 0.3;
        }
    });

    const floors = type === 'wide' ? 5 : 10;

    return (
        <group ref={group} position={position}>
            {/* Wireframe Foundation */}
            <mesh ref={wireframeRef}>
                <boxGeometry args={[4, 10, 4]} />
                <meshBasicMaterial color={STEEL_BLUE} wireframe transparent opacity={0.3} />
            </mesh>

            {/* Solid Structure */}
            <mesh ref={solidRef} scale={[0.98, 0.99, 0.98]} castShadow receiveShadow>
                <boxGeometry args={[4, 10, 4]} />
                <meshStandardMaterial
                    color={type === 'wide' ? '#1a1a1a' : '#2a2a2a'}
                    roughness={0.3}
                    metalness={0.7}
                    transparent
                    opacity={0}
                />
            </mesh>

            {/* Glowing Windows */}
            <mesh ref={windowsRef} position={[0, 0, 2.01]}>
                <planeGeometry args={[3.5, 9.5]} />
                <meshStandardMaterial
                    color={GOLD_COLOR}
                    emissive={GOLD_COLOR}
                    emissiveIntensity={0}
                    transparent
                    opacity={0.6}
                />
            </mesh>

            {/* Floor Grid Lines */}
            {Array.from({ length: floors }).map((_, i) => (
                <mesh key={i} position={[0, (i / floors) * 10 - 5, 2.05]} rotation={[0, 0, 0]}>
                    <planeGeometry args={[4.1, 0.05]} />
                    <meshBasicMaterial color={GOLD_COLOR} transparent opacity={0.3} />
                </mesh>
            ))}

            {/* Top Accent */}
            <mesh position={[0, 5.2, 0]} castShadow>
                <boxGeometry args={[4.2, 0.4, 4.2]} />
                <meshStandardMaterial color={GOLD_COLOR} emissive={GOLD_COLOR} emissiveIntensity={0.5} />
            </mesh>
        </group>
    );
};

// Animated Construction Crane
const Crane = () => {
    const group = useRef<THREE.Group>(null);
    const jib = useRef<THREE.Group>(null);
    const hook = useRef<THREE.Group>(null);
    const scroll = useScroll();

    useFrame((state, delta) => {
        if (!group.current || !jib.current || !hook.current) return;

        const r = scroll.range(0, 1);

        // Crane rotation follows scroll
        group.current.rotation.y = THREE.MathUtils.lerp(
            group.current.rotation.y,
            -Math.PI / 4 + r * Math.PI * 0.5,
            delta * 2
        );

        // Jib subtle movement
        jib.current.rotation.z = Math.sin(state.clock.elapsedTime * 0.5) * 0.05;

        // Hook swaying
        hook.current.rotation.z = Math.sin(state.clock.elapsedTime * 1.5) * 0.1;
        hook.current.position.y = -8 + Math.sin(state.clock.elapsedTime * 0.8) * 1;
    });

    return (
        <group ref={group} position={[18, -5, -12]} rotation={[0, -Math.PI / 4, 0]}>
            {/* Main Tower */}
            <mesh position={[0, 10, 0]} castShadow>
                <boxGeometry args={[1.2, 20, 1.2]} />
                <meshStandardMaterial color={GOLD_COLOR} metalness={0.8} roughness={0.2} />
            </mesh>

            {/* Counter-jib */}
            <mesh position={[-6, 20, 0]}>
                <boxGeometry args={[12, 0.8, 0.8]} />
                <meshStandardMaterial color={GOLD_COLOR} />
            </mesh>

            {/* Working Jib */}
            <group ref={jib} position={[0, 20, 0]}>
                <mesh position={[12, 0, 0]}>
                    <boxGeometry args={[24, 0.8, 0.8]} />
                    <meshStandardMaterial color={GOLD_COLOR} metalness={0.8} roughness={0.2} />
                </mesh>

                {/* Hook Cable */}
                <mesh position={[20, -4, 0]}>
                    <cylinderGeometry args={[0.08, 0.08, 8]} />
                    <meshStandardMaterial color="#222" />
                </mesh>

                {/* Hook */}
                <group ref={hook} position={[20, -8, 0]}>
                    <mesh castShadow>
                        <boxGeometry args={[1.5, 0.4, 2]} />
                        <meshStandardMaterial color={STEEL_BLUE} metalness={0.9} roughness={0.1} />
                    </mesh>
                </group>
            </group>

            {/* Support Cables */}
            {[-1, 1].map((side, i) => (
                <mesh key={i} position={[0, 10, side * 0.6]} rotation={[0, 0, side * 0.2]}>
                    <cylinderGeometry args={[0.05, 0.05, 20]} />
                    <meshStandardMaterial color="#666" />
                </mesh>
            ))}
        </group>
    );
};

// Dynamic Camera Movement
const CameraRig = () => {
    const scroll = useScroll();
    const { camera } = useThree();
    const targetPos = useRef(new THREE.Vector3());
    const targetLookAt = useRef(new THREE.Vector3());

    useFrame((state, delta) => {
        const offset = scroll.offset;

        // Multi-stage camera journey
        let z, y, x, lookY;

        if (offset < 0.2) {
            // Stage 1: High angle overview
            z = 35 - offset * 50;
            y = 8 - offset * 20;
            x = 0;
            lookY = 0;
        } else if (offset < 0.5) {
            // Stage 2: Orbit around buildings
            const t = (offset - 0.2) / 0.3;
            z = 25 * Math.cos(t * Math.PI);
            x = 25 * Math.sin(t * Math.PI);
            y = 5 - t * 10;
            lookY = -5;
        } else {
            // Stage 3: Close-up ground level
            const t = (offset - 0.5) / 0.5;
            z = 15 - t * 5;
            y = -3 - t * 2;
            x = t * 5;
            lookY = -3;
        }

        // Mouse parallax
        const mx = state.pointer.x * 3;
        const my = state.pointer.y * 3;

        targetPos.current.set(x + mx * 0.5, y + my * 0.5, z);
        targetLookAt.current.set(mx * 2, lookY + my, 0);

        camera.position.lerp(targetPos.current, delta * 1.5);

        const currentLookAt = new THREE.Vector3();
        camera.getWorldDirection(currentLookAt);
        currentLookAt.multiplyScalar(10).add(camera.position);
        currentLookAt.lerp(targetLookAt.current, delta * 2);
        camera.lookAt(currentLookAt);
    });

    return null;
};

// Floating Blueprint Particles
const FloatingBlueprints = () => {
    const mesh = useRef<THREE.InstancedMesh>(null);
    const count = 50;
    const dummy = useMemo(() => new THREE.Object3D(), []);
    const particles = useMemo(() => {
        return new Array(count).fill(0).map(() => ({
            position: [
                (Math.random() - 0.5) * 60,
                (Math.random() - 0.5) * 60,
                (Math.random() - 0.5) * 30
            ],
            rotation: [Math.random() * Math.PI, Math.random() * Math.PI, 0],
            scale: 0.4 + Math.random() * 0.8,
            speed: 0.1 + Math.random() * 0.2
        }));
    }, []);

    useFrame((state) => {
        if (!mesh.current) return;
        const time = state.clock.getElapsedTime();

        particles.forEach((p, i) => {
            const yOffset = Math.sin(time * p.speed + i * 0.5) * 3;
            const xOffset = Math.cos(time * p.speed * 0.5 + i) * 2;

            dummy.position.set(
                p.position[0] + xOffset,
                p.position[1] + yOffset,
                p.position[2]
            );
            dummy.rotation.set(
                p.rotation[0] + time * 0.05,
                p.rotation[1] + time * 0.08,
                time * 0.03
            );
            dummy.scale.setScalar(p.scale);
            dummy.updateMatrix();
            mesh.current!.setMatrixAt(i, dummy.matrix);
        });
        mesh.current!.instanceMatrix.needsUpdate = true;
    });

    return (
        <instancedMesh ref={mesh} args={[undefined, undefined, count]}>
            <planeGeometry args={[2.5, 2.5]} />
            <meshBasicMaterial
                color={STEEL_BLUE}
                transparent
                opacity={0.15}
                side={THREE.DoubleSide}
                wireframe
            />
        </instancedMesh>
    );
};

// Dust Particle System
const ConstructionDust = () => {
    const points = useRef<THREE.Points>(null);
    const count = 200; // Reduced from 1000

    const particles = useMemo(() => {
        const positions = new Float32Array(count * 3);
        const velocities = new Float32Array(count * 3);

        for (let i = 0; i < count; i++) {
            positions[i * 3] = (Math.random() - 0.5) * 40;
            positions[i * 3 + 1] = Math.random() * 20 - 10;
            positions[i * 3 + 2] = (Math.random() - 0.5) * 40;

            velocities[i * 3] = (Math.random() - 0.5) * 0.02;
            velocities[i * 3 + 1] = Math.random() * 0.02;
            velocities[i * 3 + 2] = (Math.random() - 0.5) * 0.02;
        }

        return { positions, velocities };
    }, []);

    useFrame(() => {
        if (!points.current) return;

        const positionAttribute = points.current.geometry.getAttribute('position');
        const positions = positionAttribute.array as Float32Array;

        for (let i = 0; i < count; i++) {
            positions[i * 3] += particles.velocities[i * 3];
            positions[i * 3 + 1] += particles.velocities[i * 3 + 1];
            positions[i * 3 + 2] += particles.velocities[i * 3 + 2];

            if (positions[i * 3 + 1] > 10) {
                positions[i * 3 + 1] = -10;
            }
        }

        positionAttribute.needsUpdate = true;
    });

    return (
        <points ref={points}>
            <bufferGeometry>
                <bufferAttribute
                    attach="attributes-position"
                    count={count}
                    array={particles.positions}
                    itemSize={3}
                    args={[particles.positions, 3]}
                />
            </bufferGeometry>
            <pointsMaterial
                size={0.15}
                color={GOLD_COLOR}
                transparent
                opacity={0.6}
                sizeAttenuation
            />
        </points>
    );
};

// Main Construction Scene
const ConstructionScene = () => {
    return (
        <group>
            {/* Hero Buildings - Sequential Growth */}
            <Building position={[0, -10, 0]} scale={[2.5, 5, 2.5]} triggerRange={[0, 0.25]} delay={0} />
            <Building position={[-16, -10, -8]} scale={[1.8, 4, 1.8]} triggerRange={[0.1, 0.35]} delay={1} />
            <Building position={[16, -10, -8]} scale={[1.8, 4.5, 1.8]} triggerRange={[0.15, 0.4]} delay={2} />

            {/* Mid-ground */}
            <Building position={[-10, -10, -18]} scale={[1.5, 6, 1.5]} triggerRange={[0.25, 0.55]} delay={3} type="wide" />
            <Building position={[10, -10, -18]} scale={[1.5, 5.5, 1.5]} triggerRange={[0.3, 0.6]} delay={4} />

            {/* Background skyline */}
            <Building position={[-25, -10, -30]} scale={[1.2, 7, 1.2]} triggerRange={[0.4, 0.75]} delay={5} />
            <Building position={[25, -10, -30]} scale={[1.2, 6.5, 1.2]} triggerRange={[0.45, 0.8]} delay={6} type="wide" />
            <Building position={[0, -10, -35]} scale={[1, 8, 1]} triggerRange={[0.5, 0.9]} delay={7} />

            <Crane />
            <FloatingBlueprints />
            <ConstructionDust />

            <Stars radius={150} depth={80} count={3000} factor={6} saturation={0} fade speed={0.5} />
            <Sparkles count={300} scale={50} size={3} speed={0.3} opacity={0.4} color={GOLD_COLOR} />

            {/* Enhanced Grid */}
            <gridHelper args={[120, 60, GOLD_COLOR, "#1a1a1a"]} position={[0, -10, 0]} />

            {/* Ground Plane with subtle glow */}
            <mesh position={[0, -10.1, 0]} rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
                <planeGeometry args={[120, 120]} />
                <meshStandardMaterial color="#0a0a0a" roughness={0.9} metalness={0.1} />
            </mesh>
        </group>
    );
};

interface Props {
    children: React.ReactNode;
}

export default function Services3DBackground({ children }: Props) {
    return (
        <div className="fixed inset-0 w-full h-full bg-black">
            <Canvas
                shadows
                dpr={[1, 1.5]} // Capped pixel ratio for performance
                camera={{ position: [0, 8, 35], fov: 55 }}
                gl={{ antialias: true, alpha: false }}
            >
                <color attach="background" args={['#000000']} />
                <fog attach="fog" args={['#000000', 30, 100]} />

                <ScrollControls pages={6} damping={0.15}>
                    <ConstructionScene />
                    <CameraRig />

                    {/* Advanced Lighting */}
                    <ambientLight intensity={0.15} />
                    <directionalLight
                        position={[20, 20, 10]}
                        intensity={1.5} // Increased slightly to compensate for removed spotlight
                        color={GOLD_COLOR}
                        castShadow
                        shadow-mapSize={[1024, 1024]} // Reduced shadow map size
                        shadow-bias={-0.0001}
                    />
                    <pointLight position={[-20, 10, -20]} intensity={0.6} color={STEEL_BLUE} />
                    <pointLight position={[20, 5, 20]} intensity={0.4} color={COPPER} />

                    <EffectComposer>
                        <Bloom
                            luminanceThreshold={0.8}
                            mipmapBlur
                            intensity={1.2}
                            radius={0.6}
                        />
                        <Noise opacity={0.08} />
                        <Vignette eskil={false} offset={0.15} darkness={1.2} />
                    </EffectComposer>

                    <Environment preset="night" />

                    <Scroll html style={{ width: '100%' }}>
                        {children}
                    </Scroll>
                </ScrollControls>
            </Canvas>

            {/* Grain Overlay */}
            <div
                className="fixed inset-0 pointer-events-none opacity-[0.03] mix-blend-overlay"
                style={{
                    backgroundImage: 'url("data:image/svg+xml,%3Csvg viewBox=\'0 0 400 400\' xmlns=\'http://www.w3.org/2000/svg\'%3E%3Cfilter id=\'noiseFilter\'%3E%3CfeTurbulence type=\'fractalNoise\' baseFrequency=\'0.9\' numOctaves=\'4\' /%3E%3C/filter%3E%3Crect width=\'100%25\' height=\'100%25\' filter=\'url(%23noiseFilter)\' /%3E%3C/svg%3E")',
                }}
            />
        </div>
    );
}