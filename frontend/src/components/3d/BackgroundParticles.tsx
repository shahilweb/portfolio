import React, { useRef, useMemo } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { useTheme } from '../../context/ThemeContext';

const ParticleField: React.FC<{ theme: 'dark' | 'light' }> = ({ theme }) => {
  const pointsRef = useRef<THREE.Points>(null);

  const particleCount = theme === 'dark' ? 100 : 60; // Clean, minimal count

  const [positions, colors] = useMemo(() => {
    const pos = new Float32Array(particleCount * 3);
    const col = new Float32Array(particleCount * 3);

    const darkColors = [
      new THREE.Color('#C4B5FD'), // soft lavender
      new THREE.Color('#A78BFA'), // light violet
      new THREE.Color('#818CF8'), // cool indigo
      new THREE.Color('#E0E7FF'), // soft white
    ];

    const lightColors = [
      new THREE.Color('#7C3AED'),
      new THREE.Color('#6366F1'),
      new THREE.Color('#A78BFA'),
    ];

    const activeColorSet = theme === 'dark' ? darkColors : lightColors;

    for (let i = 0; i < particleCount; i++) {
      pos[i * 3] = (Math.random() - 0.5) * 26;
      pos[i * 3 + 1] = (Math.random() - 0.5) * 26;
      pos[i * 3 + 2] = (Math.random() - 0.5) * 12;

      const chosenColor = activeColorSet[Math.floor(Math.random() * activeColorSet.length)];
      col[i * 3] = chosenColor.r;
      col[i * 3 + 1] = chosenColor.g;
      col[i * 3 + 2] = chosenColor.b;
    }

    return [pos, col];
  }, [particleCount, theme]);

  useFrame((state, delta) => {
    if (!pointsRef.current) return;
    const t = state.clock.getElapsedTime();
    const dt = Math.min(delta, 0.05);
    pointsRef.current.rotation.y = t * 0.015;
    pointsRef.current.rotation.x = t * 0.01;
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
        opacity={theme === 'dark' ? 0.35 : 0.25}
        sizeAttenuation
        blending={THREE.AdditiveBlending}
        depthWrite={false}
      />
    </points>
  );
};

export const BackgroundParticles: React.FC = () => {
  const { theme } = useTheme();

  return (
    <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden">
      <Canvas
        camera={{ position: [0, 0, 8], fov: 60 }}
        gl={{ alpha: true, antialias: false, powerPreference: 'low-power', depth: false }}
        dpr={[1, 1.25]}
      >
        <ParticleField theme={theme} />
      </Canvas>
    </div>
  );
};



