export default function SatelliteCard({ satellite }) {
    if (!satellite) return null

        return (
            <div style={panelStyle}>
            <h3>{satellite.name}</h3>
            <p>ID: {satellite.id}</p>
            <p>bStar: {satellite.bstar}</p>
            </div>
        )
}

const panelStyle = {
    position: 'fixed',
    left: 20,
    bottom: 20,
    background: 'rgba(0,0,0,0.7)',
    color: '#fff',
    padding: '15px',
    borderRadius: '8px',
    zIndex: 10
}