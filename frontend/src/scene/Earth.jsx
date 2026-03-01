import { useLoader } from '@react-three/fiber'
import { TextureLoader } from 'three'
import { useFrame } from '@react-three/fiber'
import { useRef } from 'react'
import * as THREE from 'three'

export default function Earth() {
  const meshRef = useRef()

  const dayMap = useLoader(TextureLoader, '/texture/2k_earth_daymap.jpg')
  const nightMap = useLoader(TextureLoader, '/texture/2k_earth_nightmap.jpg')

  const shaderMaterial = new THREE.ShaderMaterial({
      uniforms: {
      dayTexture: { value: dayMap },
      nightTexture: { value: nightMap },
      lightDirection: { value: new THREE.Vector3(1, 0, 0) }
    },
    vertexShader: `
        varying vec2 vUv;
        varying vec3 vNormal;
        void main() {
            vUv = uv;
            vNormal = normalize(normalMatrix * normal);
            gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0);
        }
`   ,
    fragmentShader: `
        uniform sampler2D dayTexture;
        uniform sampler2D nightTexture;
        uniform vec3 lightDirection;

        varying vec2 vUv;
        varying vec3 vNormal;

        void main() {
            float intensity = dot(vNormal, normalize(lightDirection));
            vec4 dayColor = texture2D(dayTexture, vUv);
            vec4 nightColor = texture2D(nightTexture, vUv);
            float mixValue = smoothstep(-0.1, 0.1, intensity);
            gl_FragColor = mix(nightColor, dayColor, mixValue);
        }`
    })

    useFrame(() => {
        meshRef.current.rotation.y += 0.0005
    })

    return (
        <mesh ref={meshRef} material={shaderMaterial}>
        <sphereGeometry args={[5, 64, 64]} />
        </mesh>
    )
  }