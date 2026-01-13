import { useRef, useMemo } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Float, MeshDistortMaterial, Sphere, Torus, Icosahedron, Box } from '@react-three/drei';
import * as THREE from 'three';

const FloatingShape = ({ 
  position, 
  geometry = 'sphere',
  color = '#00f0ff',
  size = 1,
  speed = 1
}: { 
  position: [number, number, number];
  geometry?: 'sphere' | 'torus' | 'icosahedron' | 'box';
  color?: string;
  size?: number;
  speed?: number;
}) => {
  const meshRef = useRef<THREE.Mesh>(null);

  useFrame((state) => {
    if (meshRef.current) {
      meshRef.current.rotation.x = state.clock.getElapsedTime() * 0.2 * speed;
      meshRef.current.rotation.y = state.clock.getElapsedTime() * 0.3 * speed;
    }
  });

  const GeometryComponent = useMemo(() => {
    switch (geometry) {
      case 'torus':
        return <Torus args={[size * 0.5, size * 0.2, 16, 32]} />;
      case 'icosahedron':
        return <Icosahedron args={[size * 0.6, 1]} />;
      case 'box':
        return <Box args={[size * 0.8, size * 0.8, size * 0.8]} />;
      default:
        return <Sphere args={[size * 0.5, 32, 32]} />;
    }
  }, [geometry, size]);

  return (
    <Float speed={2} rotationIntensity={0.5} floatIntensity={1.5}>
      <mesh ref={meshRef} position={position}>
        {GeometryComponent}
        <MeshDistortMaterial
          color={color}
          attach="material"
          distort={0.3}
          speed={2}
          roughness={0.1}
          metalness={0.8}
          emissive={color}
          emissiveIntensity={0.3}
          transparent
          opacity={0.8}
        />
      </mesh>
    </Float>
  );
};

const Scene3D = ({ variant = 'hero' }: { variant?: 'hero' | 'about' | 'skills' }) => {
  const shapes = useMemo(() => {
    switch (variant) {
      case 'hero':
        return [
          { position: [-4, 2, -3] as [number, number, number], geometry: 'icosahedron' as const, color: '#00f0ff', size: 1.2 },
          { position: [4, -1, -4] as [number, number, number], geometry: 'torus' as const, color: '#a855f7', size: 1 },
          { position: [-3, -2, -2] as [number, number, number], geometry: 'sphere' as const, color: '#ec4899', size: 0.8 },
          { position: [3, 2, -5] as [number, number, number], geometry: 'box' as const, color: '#00f0ff', size: 0.6 },
          { position: [0, -3, -3] as [number, number, number], geometry: 'icosahedron' as const, color: '#a855f7', size: 0.5 },
        ];
      case 'about':
        return [
          { position: [5, 0, -4] as [number, number, number], geometry: 'sphere' as const, color: '#00f0ff', size: 1.5 },
          { position: [-5, 1, -5] as [number, number, number], geometry: 'torus' as const, color: '#a855f7', size: 0.8 },
        ];
      case 'skills':
        return [
          { position: [-6, 2, -4] as [number, number, number], geometry: 'icosahedron' as const, color: '#00f0ff', size: 1 },
          { position: [6, -2, -5] as [number, number, number], geometry: 'box' as const, color: '#a855f7', size: 0.7 },
        ];
      default:
        return [];
    }
  }, [variant]);

  return (
    <div className="absolute inset-0 pointer-events-none">
      <Canvas camera={{ position: [0, 0, 8], fov: 50 }}>
        <ambientLight intensity={0.3} />
        <pointLight position={[10, 10, 10]} intensity={1} color="#00f0ff" />
        <pointLight position={[-10, -10, -10]} intensity={0.5} color="#a855f7" />
        {shapes.map((shape, index) => (
          <FloatingShape 
            key={index} 
            {...shape}
            speed={0.5 + index * 0.2}
          />
        ))}
      </Canvas>
    </div>
  );
};

export default Scene3D;
