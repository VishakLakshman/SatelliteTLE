import { Canvas } from '@react-three/fiber'
import { Stars, OrbitControls } from '@react-three/drei'
import Earth from './Earth'
import Atmosphere from './Atmosphere'
import SatelliteLayer from './SatelliteLayer'
import { useRef } from 'react'

export default function SpaceScene({ sats, onSelect }) {
     const cameraRef = useRef()

  return (
    <Canvas camera={{ position: [0, 0, 15], fov: 60 }}
            onCreated={({ camera }) => (cameraRef.current = camera)}
    >
        <color attach="background" args={['#000010']} />
        <ambientLight intensity={3.8} />
        <pointLight position={[10, 10, 10]} />

        <Earth />
        <Atmosphere />

        <Stars radius={300} depth={60} count={20000} factor={7} fade />

        <OrbitControls enablePan enableZoom enableRotate />

        <SatelliteLayer sats={sats} onSelect={onSelect} />
    </Canvas>
  )
}