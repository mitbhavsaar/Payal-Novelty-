import React, { useRef, useState } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { OrbitControls, Float, Sparkles } from '@react-three/drei';

function InteractiveGem() {
  const meshRef = useRef();
  const [hovered, setHover] = useState(false);
  const [clicked, setClick] = useState(false);

  // Rotation animation in each frame
  useFrame((state) => {
    if (meshRef.current) {
      meshRef.current.rotation.y = state.clock.getElapsedTime() * 0.4;
      meshRef.current.rotation.x = state.clock.getElapsedTime() * 0.2;
    }
  });

  return (
    <Float speed={3} rotationIntensity={1.5} floatIntensity={1.5}>
      <mesh
        ref={meshRef}
        scale={clicked ? 1.4 : hovered ? 1.25 : 1.1}
        onClick={() => setClick(!clicked)}
        onPointerOver={() => setHover(true)}
        onPointerOut={() => setHover(false)}
      >
        <icosahedronGeometry args={[1, 0]} />
        <meshStandardMaterial
          color={hovered ? "#FFF1F4" : "#D4AF37"}
          metalness={0.9}
          roughness={0.1}
          clearcoat={1.0}
          clearcoatRoughness={0.05}
        />
      </mesh>
    </Float>
  );
}

export default function ThreeDElement() {
  return (
    <div className="w-full h-full relative min-h-[300px]">
      <Canvas camera={{ position: [0, 0, 3.5], fov: 50 }}>
        <ambientLight intensity={0.8} />
        <pointLight position={[10, 10, 10]} intensity={1.5} />
        <directionalLight position={[-5, 5, -5]} intensity={0.5} />
        
        {/* Sparkles around the 3D element */}
        <Sparkles count={30} scale={3} size={2} speed={0.4} color="#D4AF37" />
        
        <InteractiveGem />
        
        <OrbitControls enableZoom={false} autoRotate={false} />
      </Canvas>
      
      {/* User instruction tip */}
      <div className="absolute bottom-4 left-1/2 -translate-x-1/2 bg-neutral-dark/80 backdrop-blur-md px-3 py-1.5 rounded-full text-[10px] text-primary border border-primary/20 pointer-events-none select-none tracking-wider uppercase font-semibold">
        Drag to rotate • Click to inspect
      </div>
    </div>
  );
}
