import { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { Html } from '@react-three/drei';

export default function Planet({
  distance = 0,
  speed = 0.01,
  size = 1,
  color = 'white',
  rotationSpeed = 0.01,
  name,
  textureUrl,
  hasRing = false,
  ringColor = '#aaaaaa',
  ringInnerRadius = 1.5,
  ringOuterRadius = 2.5
}) {
  const groupRef = useRef();
  const meshRef = useRef();

  useFrame(({ clock }) => {
    const t = clock.getElapsedTime();
    // Orbital rotation
    if (groupRef.current && distance > 0) {
      groupRef.current.position.x = Math.cos(t * speed) * distance;
      groupRef.current.position.z = Math.sin(t * speed) * distance;
    }
    // Axial rotation
    if (meshRef.current) {
      meshRef.current.rotation.y += rotationSpeed;
    }
  });

  return (
    <group ref={groupRef}>
      <mesh ref={meshRef}>
        <sphereGeometry args={[size, 64, 64]} />
        <meshStandardMaterial 
          color={color} 
          roughness={0.7} 
          metalness={0.1}
        />
        {/* Optional Ring for Saturn */}
        {hasRing && (
          <mesh rotation-x={Math.PI / 2}>
            <ringGeometry args={[ringInnerRadius, ringOuterRadius, 64]} />
            <meshStandardMaterial 
              color={ringColor} 
              side={THREE.DoubleSide} 
              transparent={true} 
              opacity={0.6}
            />
          </mesh>
        )}
      </mesh>
      
      {/* Label */}
      <Html distanceFactor={15} center position={[0, size + 0.5, 0]}>
        <div style={{ color: 'white', fontFamily: 'sans-serif', fontSize: '14px', background: 'rgba(0,0,0,0.6)', padding: '4px 8px', borderRadius: '4px', border: '1px solid rgba(255,255,255,0.2)' }}>
          {name}
        </div>
      </Html>
    </group>
  );
}
