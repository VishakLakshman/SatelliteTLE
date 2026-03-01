import { Sphere } from '@react-three/drei'

function latLonToVector3(lat, lon, radius) {
  const phi = (90 - lat) * (Math.PI / 180);
  const theta = (lon + 180) * (Math.PI / 180);

  return [
    -radius * Math.sin(phi) * Math.cos(theta),
     radius * Math.cos(phi),
     radius * Math.sin(phi) * Math.sin(theta)
  ];
}

const SCALE = 0.001  // adjust this


export default function Satellite({ data, onClick }) {

    const scaledPosition = data.position.map(p => p * SCALE)


    //const scaledPosition = latLonToVector3(data.position)

    return (

        //position={[10,45, 2 + 540 / 6371]

        <mesh position={scaledPosition} onClick={() => onClick(data)}>
            <sphereGeometry args={[0.1, 16, 16]} />
            <meshStandardMaterial color={data.color} emissiveIntensity={1} />
        </mesh>
    )
}