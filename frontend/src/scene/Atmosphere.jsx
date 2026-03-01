import * as THREE from 'three'
import { useRef, useMemo } from 'react'
import { useFrame } from '@react-three/fiber'

export default function Atmosphere() {
  const meshRef = useRef()

  const material = useMemo(() => {
    return new THREE.ShaderMaterial({
      uniforms: {
        glowColor: { value: new THREE.Color(0x4da6ff) },
        viewVector: { value: new THREE.Vector3(0, 0, 0) }
      },
      vertexShader: `
        uniform vec3 viewVector;
        varying float intensity;

        void main() {
          vec3 vNormal = normalize(normalMatrix * normal);
          vec3 vNormel = normalize(normalMatrix * viewVector);
          intensity = pow(0.8 - dot(vNormal, vNormel), 3.0);

          gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
        }
      `,
      fragmentShader: `
        uniform vec3 glowColor;
        varying float intensity;

        void main() {
          gl_FragColor = vec4(glowColor, 1.0) * intensity;
        }
      `,
      side: THREE.BackSide,
      blending: THREE.AdditiveBlending,
      transparent: true,
      depthWrite: false
    })
  }, [])

  useFrame(({ camera }) => {
    if (meshRef.current) {
      material.uniforms.viewVector.value
        .subVectors(camera.position, meshRef.current.position)
    }
  })

  return (
    <mesh ref={meshRef} material={material}>
      {/* Slightly larger than Earth radius (Earth = 5) */}
      <sphereGeometry args={[5.3, 64, 64]} />
    </mesh>
  )
}