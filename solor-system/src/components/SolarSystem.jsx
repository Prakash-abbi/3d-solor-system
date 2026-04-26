import { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import Sun from './Sun';
import Planet from './Planet';

// Planet Data: distance, speed, size, color, name
const PLANETS_DATA = [
  { name: 'Mercury', distance: 10, speed: 0.04, size: 0.8, color: '#b5a7a7' },
  { name: 'Venus', distance: 15, speed: 0.03, size: 1.2, color: '#e3bb76' },
  { name: 'Earth', distance: 22, speed: 0.02, size: 1.4, color: '#4b95f2' },
  { name: 'Mars', distance: 28, speed: 0.016, size: 1.0, color: '#c1440e' },
  { name: 'Jupiter', distance: 40, speed: 0.008, size: 3.5, color: '#e3dccb' },
  { 
    name: 'Saturn', 
    distance: 55, 
    speed: 0.006, 
    size: 3.0, 
    color: '#e2bf7d', 
    hasRing: true, 
    ringColor: '#a8946e',
    ringInnerRadius: 3.5,
    ringOuterRadius: 5.5
  },
  { name: 'Uranus', distance: 70, speed: 0.004, size: 2.0, color: '#4b70dd' },
  { name: 'Neptune', distance: 85, speed: 0.003, size: 1.9, color: '#274687' },
];

export default function SolarSystem() {
  const groupRef = useRef();

  return (
    <group ref={groupRef}>
      <Sun size={5} />
      
      {PLANETS_DATA.map((planet) => (
        <Planet 
          key={planet.name}
          name={planet.name}
          distance={planet.distance}
          speed={planet.speed}
          size={planet.size}
          color={planet.color}
          rotationSpeed={0.01 + Math.random() * 0.02}
          hasRing={planet.hasRing}
          ringColor={planet.ringColor}
          ringInnerRadius={planet.ringInnerRadius}
          ringOuterRadius={planet.ringOuterRadius}
        />
      ))}
    </group>
  );
}
