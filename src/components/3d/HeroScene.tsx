import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { Cloud, Environment, Float, Image } from '@react-three/drei';
import { Suspense, useRef, useLayoutEffect } from 'react';
import * as THREE from 'three';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const ArchitecturalComposition = () => {
    const groupRef = useRef<THREE.Group>(null);
    const { viewport } = useThree();

    useLayoutEffect(() => {
        if (!groupRef.current) return;

        // Initial animation
        gsap.from(groupRef.current.position, {
            y: -5,
            duration: 2,
            ease: "power3.out"
        });

        // Scroll animation
        const tl = gsap.timeline({
            scrollTrigger: {
                trigger: "body",
                start: "top top",
                end: "bottom bottom",
                scrub: 1
            }
        });

        tl.to(groupRef.current.position, {
            y: 3,
            z: 1,
            ease: "none"
        });

        tl.to(groupRef.current.rotation, {
            y: Math.PI / 8,
            ease: "none"
        }, "<");

    }, []);

    useFrame((state) => {
        if (!groupRef.current) return;
        // Subtle mouse parallax
        const { x, y } = state.pointer;
        groupRef.current.rotation.x = THREE.MathUtils.lerp(groupRef.current.rotation.x, -y * 0.05, 0.05);
        groupRef.current.rotation.y = THREE.MathUtils.lerp(groupRef.current.rotation.y, x * 0.05, 0.05);
    });

    return (
        <group ref={groupRef}>
            {/* Main Feature Image - Parallax Layer 1 */}
            {/* <Float speed={1.5} rotationIntensity={0.2} floatIntensity={0.5}>
                <Image
                    url="/img1.jpg"
                    position={[0, 0, 0]}
                    scale={[viewport.width / 2.5, viewport.height / 2]}
                    transparent
                    opacity={1}
                />
            </Float>

            <Float speed={2} rotationIntensity={0.5} floatIntensity={1} position={[4, -1, -2]}>
                <Image
                    url="/img3.jpg"
                    scale={[5, 4]}
                    transparent
                    opacity={0.9}
                />
            </Float>
            <Float speed={2} rotationIntensity={0.5} floatIntensity={1} position={[-4, -1, -2]}>
                <Image
                    url="/img3.jpg"
                    scale={[5, 4]}
                    transparent
                    opacity={0.9}
                />
            </Float> */}
        </group>
    );
};

export const HeroSceneContent = () => {
    return (
        <group>
            {/* Lighting Setup - Can be overridden or managed by parent if needed, but keeping local for now if isolated */}
            <ambientLight intensity={1} />
            <pointLight position={[10, 10, 10]} intensity={1.5} color="#fff" />
            <spotLight position={[-10, 20, 10]} angle={0.3} penumbra={1} intensity={2} castShadow />

            <Environment preset="city" />

            <Suspense fallback={null}>
                {/* Atmospheric Environment */}
                {/* Subtle clouds to add depth, low opacity */}
                <Cloud opacity={0.3} speed={0.1} bounds={[10, 2, 2]} segments={10} position={[0, 0, -5]} color="#d0cbc7" />

                <ArchitecturalComposition />

            </Suspense>
        </group>
    )
}

// Keep the original default export for backward compatibility or independent testing if needed, 
// but Home.tsx will use HeroSceneContent.
export const HeroScene = () => {
    return (
        <div className="fixed inset-0 z-0 bg-gradient-to-b from-[#E8E4DF] to-[#dcd8d3]">
            <Canvas camera={{ position: [0, 0, 10], fov: 30 }} dpr={[1, 2]}>
                <HeroSceneContent />
            </Canvas>
        </div>
    )
}
