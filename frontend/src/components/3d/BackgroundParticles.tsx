import React, { useRef, useMemo } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { useTheme } from '../../context/ThemeContext';

const ParticleField: React.FC<{ theme: 'dark' | 'cream' }> = ({ theme }) => {
  const pointsRef = useRef<THREE.Points>(null);

  const particleCount = theme === 'dark' ? 600 : 300;

  const [positions, colors] = useMemo(() => {
    const pos = new Float32Array(particleCount * 3);
    const col = new Float32Array(particleCount * 3);

    const darkColors = [
      new THREE.Color('#6366F1'),
      new THREE.Color('#8B5CF6'),
      new THREE.Color('#06B6D4'),
      new THREE.Color('#E0E7FF'),
    ];

    const creamColors = [
      new THREE.Color('#7C3AED'),
      new THREE.Color('#C59B27'),
      new THREE.Color('#D97706'),
      new THREE.Color('#9E886D'),
    ];

    const activeColorSet = theme === 'dark' ? darkColors : creamColors;

    for (let i = 0; i < particleCount; i++) {
      pos[i * 3] = (Math.random() - 0.5) * 25;
      pos[i * 3 + 1] = (Math.random() - 0.5) * 25;
      pos[i * 3 + 2] = (Math.random() - 0.5) * 15;

      const chosenColor = activeColorSet[Math.floor(Math.random() * activeColorSet.length)];
      col[i * 3] = chosenColor.r;
      col[i * 3 + 1] = chosenColor.g;
      col[i * 3 + 2] = chosenColor.b;
    }

    return [pos, col];
  }, [particleCount, theme]);

  useFrame((state) => {
    if (!pointsRef.current) return;
    const t = state.clock.getElapsedTime();
    pointsRef.current.rotation.y = t * 0.03 + state.pointer.x * 0.05;
    pointsRef.current.rotation.x = t * 0.02 + state.pointer.y * 0.05;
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
        size={theme === 'dark' ? 0.06 : 0.07}
        vertexColors
        transparent
        opacity={theme === 'dark' ? 0.65 : 0.45}
        sizeAttenuation
        blending={THREE.AdditiveBlending}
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
        gl={{ alpha: true, antialias: false }}
        dpr={[1, 1.5]}
      >
        <ParticleField theme={theme} />
      </Canvas>
    </div>
  );
};
