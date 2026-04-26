import { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { Html } from '@react-three/drei';

export default function Sun({ size = 5 }) {
  const meshRef = useRef();

  useFrame(() => {
    if (meshRef.current) {
      meshRef.current.rotation.y += 0.005;
    }
  });

  return (
    <group>
      <mesh ref={meshRef}>
        <sphereGeometry args={[size, 64, 64]} />
        {/* We use an emissive material to make the sun glow */}
        <meshStandardMaterial 
          color="#FDB813" 
          emissive="#FDB813" 
          emissiveIntensity={1.5} 
          roughness={1}
        />
      </mesh>
      
      {/* Point light to illuminate the planets */}
      <pointLight 
        color="#ffffff" 
        intensity={5} 
        distance={300} 
        decay={1.5}
        castShadow
      />
      
      <Html distanceFactor={25} center position={[0, size + 1, 0]}>
        <div style={{ color: '#ffcc00', fontWeight: 'bold', fontFamily: 'sans-serif', fontSize: '14px', background: 'rgba(0,0,0,0.5)', padding: '2px 6px', borderRadius: '4px' }}>
          Sun
        </div>
      </Html>
    </group>
  );
}
