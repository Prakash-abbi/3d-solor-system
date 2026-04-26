import { Canvas } from '@react-three/fiber';
import { OrbitControls, Stars } from '@react-three/drei';
import { EffectComposer, Bloom } from '@react-three/postprocessing';
import SolarSystem from './components/SolarSystem';

function App() {
  return (
    <div style={{ width: '100vw', height: '100vh', background: '#000000' }}>
      <Canvas camera={{ position: [0, 50, 100], fov: 45 }}>
        {/* Background stars */}
        <Stars radius={150} depth={50} count={8000} factor={4} saturation={0.5} fade speed={0.5} />
        
        {/* Ambient light for subtle illumination of the dark sides */}
        <ambientLight intensity={0.4} color="#ffffff" />
        
        {/* Solar System Components */}
        <SolarSystem />
        
        {/* Camera Controls */}
        <OrbitControls enablePan={true} enableZoom={true} enableRotate={true} />
        
        {/* Post-processing effects for realistic sun glow */}
        <EffectComposer>
          <Bloom luminanceThreshold={1.2} luminanceSmoothing={0.9} height={300} intensity={1.0} />
        </EffectComposer>
      </Canvas>
    </div>
  );
}

export default App;