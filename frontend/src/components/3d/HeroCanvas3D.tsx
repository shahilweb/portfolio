import React, { useRef, useMemo } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Float, MeshDistortMaterial, Sphere, Torus, Octahedron, Stars } from '@react-three/drei';
import * as THREE from 'three';
import { useTheme } from '../../context/ThemeContext';

const InteractiveCore: React.FC<{ theme: 'dark' | 'cream' }> = ({ theme }) => {
  const meshRef = useRef<THREE.Mesh>(null);
  const ringRef = useRef<THREE.Mesh>(null);
  const ring2Ref = useRef<THREE.Mesh>(null);

  const colors = useMemo(() => {
    return theme === 'dark'
      ? {
          core: '#6366F1',
          distort: '#8B5CF6',
          ring: '#06B6D4',
          ring2: '#EC4899',
          light1: '#818CF8',
          light2: '#22D3EE',
        }
      : {
          core: '#7C3AED',
          distort: '#C59B27',
          ring: '#D97706',
          ring2: '#6D28D9',
          light1: '#C084FC',
          light2: '#FBBF24',
        };
  }, [theme]);

  useFrame((state) => {
    const { clock, pointer } = state;
    const t = clock.getElapsedTime();

    if (meshRef.current) {
      meshRef.current.rotation.x = t * 0.2 + pointer.y * 0.4;
      meshRef.current.rotation.y = t * 0.3 + pointer.x * 0.4;
    }

    if (ringRef.current) {
      ringRef.current.rotation.x = Math.PI / 2 + Math.sin(t * 0.5) * 0.2;
      ringRef.current.rotation.y = t * 0.4;
      ringRef.current.rotation.z = Math.cos(t * 0.3) * 0.2;
    }

    if (ring2Ref.current) {
      ring2Ref.current.rotation.x = Math.cos(t * 0.4) * 0.3;
      ring2Ref.current.rotation.y = -t * 0.5;
      ring2Ref.current.rotation.z = Math.PI / 3;
    }
  });

  return (
    <group position={[0, 0, 0]}>
      {/* Central Morphing Liquid Sphere */}
      <Float speed={2.5} rotationIntensity={1.2} floatIntensity={1.5}>
        <Sphere ref={meshRef} args={[1.4, 64, 64]}>
          <MeshDistortMaterial
            color={colors.core}
            attach="material"
            distort={0.45}
            speed={2}
            roughness={0.15}
            metalness={0.8}
            wireframe={false}
          />
        </Sphere>
      </Float>

      {/* Orbiting Orbital Torus Rings */}
      <Torus ref={ringRef} args={[2.2, 0.04, 16, 100]}>
        <meshStandardMaterial
          color={colors.ring}
          emissive={colors.ring}
          emissiveIntensity={0.6}
          roughness={0.2}
          metalness={0.9}
        />
      </Torus>

      <Torus ref={ring2Ref} args={[2.7, 0.03, 16, 100]}>
        <meshStandardMaterial
          color={colors.ring2}
          emissive={colors.ring2}
          emissiveIntensity={0.4}
          roughness={0.3}
          metalness={0.8}
        />
      </Torus>

      {/* Floating Geometric Satellites */}
      <Float speed={3} rotationIntensity={2} floatIntensity={2}>
        <Octahedron args={[0.35]} position={[2.5, 1.2, -0.5]}>
          <meshStandardMaterial color={colors.distort} metalness={0.9} roughness={0.1} />
        </Octahedron>
      </Float>

      <Float speed={2.8} rotationIntensity={1.8} floatIntensity={2.5}>
        <Octahedron args={[0.25]} position={[-2.4, -1.1, 0.8]}>
          <meshStandardMaterial color={colors.ring} metalness={0.9} roughness={0.1} />
        </Octahedron>
      </Float>

      <Float speed={3.2} rotationIntensity={2.2} floatIntensity={1.8}>
        <Sphere args={[0.2, 32, 32]} position={[-1.8, 2.0, -1]}>
          <meshStandardMaterial color={colors.ring2} metalness={0.8} roughness={0.2} />
        </Sphere>
      </Float>
    </group>
  );
};

export const HeroCanvas3D: React.FC = () => {
  const { theme } = useTheme();

  return (
    <div className="w-full h-full min-h-[420px] md:min-h-[560px] relative pointer-events-auto">
      <Canvas
        camera={{ position: [0, 0, 6], fov: 48 }}
        gl={{ antialias: true, alpha: true }}
        dpr={[1, 2]}
      >
        {/* Lights */}
        <ambientLight intensity={theme === 'dark' ? 0.6 : 0.9} />
        <directionalLight position={[10, 10, 5]} intensity={1.5} />
        <pointLight
          position={[-10, -10, -5]}
          color={theme === 'dark' ? '#06B6D4' : '#C59B27'}
          intensity={2}
        />
        <pointLight
          position={[0, 5, 2]}
          color={theme === 'dark' ? '#8B5CF6' : '#7C3AED'}
          intensity={1.8}
        />

        {/* Subtle Stars in 3D scene */}
        <Stars
          radius={50}
          depth={40}
          count={theme === 'dark' ? 1200 : 400}
          factor={3}
          saturation={0}
          fade
          speed={1}
        />

        <InteractiveCore theme={theme} />
      </Canvas>
    </div>
  );
};
