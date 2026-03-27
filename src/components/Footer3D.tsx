import React, { useRef, Suspense } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { PerspectiveCamera, Float, ContactShadows, Preload, OrbitControls } from '@react-three/drei';
import { motion } from 'motion/react';
import * as THREE from 'three';

const VisionaryCore = React.memo(function VisionaryCore() {
  const coreRef = useRef<THREE.Mesh>(null);
  const wireframe1Ref = useRef<THREE.Mesh>(null);
  const wireframe2Ref = useRef<THREE.Mesh>(null);
  const wireframe3Ref = useRef<THREE.Mesh>(null);

  useFrame((state) => {
    const t = state.clock.getElapsedTime();
    if (coreRef.current) {
      coreRef.current.scale.setScalar(1 + Math.sin(t * 2) * 0.15);
      coreRef.current.rotation.y = t * 0.5;
    }
    if (wireframe1Ref.current) {
      wireframe1Ref.current.rotation.x = t * 0.2;
      wireframe1Ref.current.rotation.y = t * 0.3;
    }
    if (wireframe2Ref.current) {
      wireframe2Ref.current.rotation.z = t * 0.4;
      wireframe2Ref.current.rotation.x = -t * 0.1;
    }
    if (wireframe3Ref.current) {
      wireframe3Ref.current.rotation.y = -t * 0.2;
      wireframe3Ref.current.rotation.z = -t * 0.3;
    }
  });

  return (
    <group>
      {/* Central Pulsing Core */}
      <mesh ref={coreRef}>
        <sphereGeometry args={[1.2, 32, 32]} />
        <meshStandardMaterial 
          color="#f59e0b" 
          emissive="#f59e0b" 
          emissiveIntensity={4} 
          transparent 
          opacity={0.9}
        />
      </mesh>

      {/* Holographic Wireframes */}
      <mesh ref={wireframe1Ref}>
        <icosahedronGeometry args={[2.8, 1]} />
        <meshStandardMaterial 
          color="#f59e0b" 
          wireframe 
          transparent 
          opacity={0.4} 
          emissive="#f59e0b" 
          emissiveIntensity={2}
        />
      </mesh>

      <mesh ref={wireframe2Ref}>
        <torusGeometry args={[3.5, 0.015, 16, 100]} />
        <meshStandardMaterial 
          color="#ffffff" 
          transparent 
          opacity={0.3} 
          emissive="#ffffff" 
          emissiveIntensity={1}
        />
      </mesh>

      <mesh ref={wireframe3Ref}>
        <octahedronGeometry args={[4.2, 2]} />
        <meshStandardMaterial 
          color="#f59e0b" 
          wireframe 
          transparent 
          opacity={0.1} 
          emissive="#f59e0b" 
          emissiveIntensity={0.5}
        />
      </mesh>

      {/* Floating Data Particles */}
      {[...Array(30)].map((_, i) => (
        <Float key={i} speed={4} rotationIntensity={3} floatIntensity={3}>
          <mesh position={[
            (Math.random() - 0.5) * 10,
            (Math.random() - 0.5) * 10,
            (Math.random() - 0.5) * 6
          ]}>
            <boxGeometry args={[0.04, 0.04, 0.04]} />
            <meshStandardMaterial color="#f59e0b" emissive="#f59e0b" emissiveIntensity={4} />
          </mesh>
        </Float>
      ))}
      
      <Preload all />
    </group>
  );
});

export default function Footer3D() {
  return (
    <div className="h-[450px] w-full relative overflow-hidden rounded-[3rem] border border-zinc-900 bg-black group">
      <Suspense fallback={
        <div className="w-full h-full flex items-center justify-center text-zinc-800 font-black uppercase tracking-widest text-xs animate-pulse">
          Vision Initializing...
        </div>
      }>
        <Canvas dpr={[1, 1.5]} camera={{ position: [0, 0, 10], fov: 50 }}>
          <OrbitControls enableZoom={false} autoRotate autoRotateSpeed={0.5} />
          <ambientLight intensity={0.2} />
          <pointLight position={[10, 10, 10]} intensity={2} color="#f59e0b" />
          <pointLight position={[-10, -10, -10]} intensity={1} color="#ffffff" />
          <spotLight position={[0, 15, 0]} intensity={3} angle={0.6} penumbra={1} color="#f59e0b" />
          
          <VisionaryCore />
          
          <ContactShadows
            position={[0, -5, 0]}
            opacity={0.5}
            scale={20}
            blur={2.5}
            far={10}
          />
        </Canvas>
      </Suspense>
      
      {/* Overlay Text */}
      <div className="absolute top-12 left-12 z-10 pointer-events-none">
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
        >
          <div className="text-[10px] uppercase tracking-[0.6em] text-zinc-500 font-bold mb-4 opacity-40 group-hover:opacity-100 transition-opacity">
            Strategic Vision
          </div>
          <div className="text-5xl font-black uppercase tracking-tighter text-white leading-none">
            Al-Majid <span className="text-amber-500 italic">Vision</span>
          </div>
          <p className="mt-4 text-zinc-600 text-xs font-bold uppercase tracking-widest max-w-[200px] leading-relaxed">
            Engineering the future of automotive luxury in the Middle East.
          </p>
        </motion.div>
      </div>

      {/* Gradient Overlay */}
      <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent pointer-events-none" />
      <div className="absolute inset-0 bg-radial-gradient from-transparent to-black/60 pointer-events-none" />
    </div>
  );
}
