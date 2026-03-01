import { Line } from '@react-three/drei'

const SCALE = 0.001

export default function OrbitLine({ data }) {

    if (!data.orbitline) return null

    const scaled = data.orbitline.map(p => p.map(v => v * SCALE))

    return (
        <Line points={scaled} color={data.color} lineWidth={1} />
    )
}