import React, { useRef, useMemo, useEffect, useState } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { useTheme } from '../../context/ThemeContext';

/* =========================================================================
   1. Subtle 3D Glass Objects Behind Content (Ring, Sphere, Octahedron)
   ========================================================================= */
const FloatingGlassObjects: React.FC<{ theme: 'dark' | 'light' }> = ({ theme }) => {
  const ringRef = useRef<THREE.Mesh>(null);
  const sphereRef = useRef<THREE.Mesh>(null);
  const octaRef = useRef<THREE.Mesh>(null);

  useFrame((state) => {
    const t = state.clock.getElapsedTime();
    const ptr = state.pointer;

    if (ringRef.current) {
      ringRef.current.rotation.x = t * 0.15 + ptr.y * 0.2;
      ringRef.current.rotation.y = t * 0.2 + ptr.x * 0.2;
      ringRef.current.position.y = 1.2 + Math.sin(t * 0.5) * 0.2;
    }

    if (sphereRef.current) {
      sphereRef.current.position.y = -1.8 + Math.cos(t * 0.4) * 0.25;
      sphereRef.current.position.x = -4.2 + ptr.x * 0.3;
      sphereRef.current.rotation.y = t * 0.1;
    }

    if (octaRef.current) {
      octaRef.current.rotation.x = t * 0.2;
      octaRef.current.rotation.z = t * 0.15;
      octaRef.current.position.y = 2.0 + Math.sin(t * 0.6) * 0.18;
    }
  });

  const isDark = theme === 'dark';

  return (
    <group>
      {/* 1. Floating Torus Ring behind Right / Photo area */}
      <mesh ref={ringRef} position={[3.8, 1.2, -2.5]}>
        <torusGeometry args={[1.5, 0.08, 24, 64]} />
        <meshPhysicalMaterial
          color={isDark ? '#C4B5FD' : '#7C3AED'}
          emissive={isDark ? '#8B5CF6' : '#6D28D9'}
          emissiveIntensity={isDark ? 0.35 : 0.15}
          roughness={0.2}
          metalness={0.1}
          transparent
          opacity={isDark ? 0.45 : 0.3}
          wireframe={false}
        />
      </mesh>

      {/* 2. Floating Subtle Glass Sphere at Left/Bottom background */}
      <mesh ref={sphereRef} position={[-4.2, -1.8, -3.0]}>
        <sphereGeometry args={[1.1, 32, 32]} />
        <meshPhysicalMaterial
          color={isDark ? '#A78BFA' : '#8B5CF6'}
          roughness={0.15}
          metalness={0.2}
          transmission={0.85}
          ior={1.4}
          transparent
          opacity={isDark ? 0.3 : 0.2}
        />
      </mesh>

      {/* 3. Translucent Octahedron at Top Left background */}
      <mesh ref={octaRef} position={[-3.5, 2.0, -3.5]}>
        <octahedronGeometry args={[0.9, 0]} />
        <meshPhysicalMaterial
          color={isDark ? '#DDD6FE' : '#A78BFA'}
          emissive={isDark ? '#A78BFA' : '#7C3AED'}
          emissiveIntensity={isDark ? 0.25 : 0.1}
          roughness={0.25}
          transparent
          opacity={isDark ? 0.35 : 0.2}
          wireframe
        />
      </mesh>
    </group>
  );
};

/* =========================================================================
   2. Subtle Airflow Stream Trails (Thin Violet-White Vectors)
   ========================================================================= */
const SubtleAirflow: React.FC<{ theme: 'dark' | 'light' }> = ({ theme }) => {
  const pointsRef = useRef<THREE.Points>(null);
  const streamCount = 90; // Clean, non-distracting minimal density

  const [initialData, positions, colors] = useMemo(() => {
    const pos = new Float32Array(streamCount * 3);
    const col = new Float32Array(streamCount * 3);
    const meta: { speed: number; freq: number; amp: number; yBase: number; zBase: number; phase: number }[] = [];

    const isDark = theme === 'dark';
    const c1 = new THREE.Color(isDark ? '#C4B5FD' : '#8B5CF6'); // Soft lavender
    const c2 = new THREE.Color(isDark ? '#DDD6FE' : '#A78BFA'); // Light violet
    const c3 = new THREE.Color(isDark ? '#E0E7FF' : '#6366F1'); // Cool violet white
    const palette = [c1, c2, c3];

    for (let i = 0; i < streamCount; i++) {
      const x = (Math.random() - 0.5) * 22;
      const yBase = (Math.random() - 0.5) * 12;
      const zBase = -1.5 + (Math.random() - 0.5) * 4;
      const speed = 0.4 + Math.random() * 0.5;
      const freq = 0.2 + Math.random() * 0.2;
      const amp = 0.3 + Math.random() * 0.4;
      const phase = Math.random() * Math.PI * 2;

      pos[i * 3] = x;
      pos[i * 3 + 1] = yBase + Math.sin(x * freq + phase) * amp;
      pos[i * 3 + 2] = zBase;

      meta.push({ speed, freq, amp, yBase, zBase, phase });

      const chosenColor = palette[Math.floor(Math.random() * palette.length)];
      col[i * 3] = chosenColor.r;
      col[i * 3 + 1] = chosenColor.g;
      col[i * 3 + 2] = chosenColor.b;
    }

    return [meta, pos, col];
  }, [theme]);

  useFrame((state, delta) => {
    if (!pointsRef.current) return;
    const posAttr = pointsRef.current.geometry.attributes.position as THREE.BufferAttribute;
    const posArr = posAttr.array as Float32Array;
    const t = state.clock.getElapsedTime();
    const dt = Math.min(delta, 0.05);

    for (let i = 0; i < streamCount; i++) {
      const { speed, freq, amp, yBase, zBase, phase } = initialData[i];
      let x = posArr[i * 3];

      x += speed * dt * 1.5;
      if (x > 11) x = -11;

      const y = yBase + Math.sin(x * freq + t * 0.3 + phase) * amp;
      const z = zBase;

      posArr[i * 3] = x;
      posArr[i * 3 + 1] = y;
      posArr[i * 3 + 2] = z;
    }
    posAttr.needsUpdate = true;
  });

  return (
    <points ref={pointsRef}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          count={positions.length / 3}
          array={positions}
          itemSize={3}
        />
        <bufferAttribute
          attach="attributes-color"
          count={colors.length / 3}
          array={colors}
          itemSize={3}
        />
      </bufferGeometry>
      <pointsMaterial
        size={theme === 'dark' ? 0.045 : 0.055}
        vertexColors
        transparent
        opacity={theme === 'dark' ? 0.4 : 0.25}
        sizeAttenuation
        blending={THREE.AdditiveBlending}
        depthWrite={false}
      />
    </points>
  );
};

/* =========================================================================
   3. Soft Minimal Atmosphere (Few Translucent Circular Dust Points)
   ========================================================================= */
const AtmosphericDust: React.FC<{ theme: 'dark' | 'light' }> = ({ theme }) => {
  const pointsRef = useRef<THREE.Points>(null);
  const count = 75; // Very sparse, subtle depth

  const [positions, colors] = useMemo(() => {
    const pos = new Float32Array(count * 3);
    const col = new Float32Array(count * 3);

    const isDark = theme === 'dark';
    const c1 = new THREE.Color(isDark ? '#C4B5FD' : '#8B5CF6');
    const c2 = new THREE.Color(isDark ? '#F1F5F9' : '#A78BFA');

    for (let i = 0; i < count; i++) {
      pos[i * 3] = (Math.random() - 0.5) * 18;
      pos[i * 3 + 1] = (Math.random() - 0.5) * 14;
      pos[i * 3 + 2] = (Math.random() - 0.5) * 8 - 1.5;

      const c = Math.random() > 0.5 ? c1 : c2;
      col[i * 3] = c.r;
      col[i * 3 + 1] = c.g;
      col[i * 3 + 2] = c.b;
    }

    return [pos, col];
  }, [theme]);

  useFrame((state, delta) => {
    if (!pointsRef.current) return;
    const t = state.clock.getElapsedTime();
    const dt = Math.min(delta, 0.05);

    pointsRef.current.rotation.y = t * 0.015;
    pointsRef.current.position.y = Math.sin(t * 0.1) * 0.1;
  });

  return (
    <points ref={pointsRef}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          count={positions.length / 3}
          array={positions}
          itemSize={3}
        />
        <bufferAttribute
          attach="attributes-color"
          count={colors.length / 3}
          array={colors}
          itemSize={3}
        />
      </bufferGeometry>
      <pointsMaterial
        size={theme === 'dark' ? 0.04 : 0.05}
        vertexColors
        transparent
        opacity={theme === 'dark' ? 0.35 : 0.2}
        sizeAttenuation
        blending={THREE.AdditiveBlending}
        depthWrite={false}
      />
    </points>
  );
};

/* =========================================================================
   4. Parallax Camera & Interactive Smooth Controller
   ========================================================================= */
const ParallaxRig: React.FC = () => {
  useFrame((state) => {
    const { pointer, camera } = state;
    camera.position.x = THREE.MathUtils.damp(camera.position.x, pointer.x * 0.35, 2.5, 0.016);
    camera.position.y = THREE.MathUtils.damp(camera.position.y, pointer.y * 0.25, 2.5, 0.016);
    camera.lookAt(0, 0, 0);
  });
  return null;
};

/* =========================================================================
   5. HeroCanvas3D Main Export Component
   ========================================================================= */
export const HeroCanvas3D: React.FC = () => {
  const { theme } = useTheme();
  const [isVisible, setIsVisible] = useState(true);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        setIsVisible(entry.isIntersecting);
      },
      { threshold: 0.05 }
    );

    if (containerRef.current) {
      observer.observe(containerRef.current);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={containerRef}
      className="w-full h-full min-h-[440px] md:min-h-[580px] relative pointer-events-none"
    >
      {isVisible && (
        <Canvas
          camera={{ position: [0, 0, 6], fov: 50 }}
          gl={{
            antialias: true,
            alpha: true,
            powerPreference: 'high-performance',
            stencil: false,
            depth: false,
          }}
          dpr={[1, 1.5]}
        >
          {/* Subtle Ambient & Soft Violet Directional Lighting */}
          <ambientLight intensity={theme === 'dark' ? 0.8 : 1.0} />
          
          {/* Soft Light Violet Key Light */}
          <directionalLight position={[5, 6, 4]} intensity={1.4} color="#DDD6FE" />
          
          {/* Subtle Point Accents */}
          <pointLight
            position={[-5, 4, 1]}
            color={theme === 'dark' ? '#C4B5FD' : '#8B5CF6'}
            intensity={1.5}
          />
          <pointLight
            position={[5, -4, 1]}
            color={theme === 'dark' ? '#818CF8' : '#6366F1'}
            intensity={1.2}
          />

          <ParallaxRig />

          {/* Clean, Non-intrusive 3D Environment */}
          <FloatingGlassObjects theme={theme} />
          <SubtleAirflow theme={theme} />
          <AtmosphericDust theme={theme} />
        </Canvas>
      )}
    </div>
  );
};



