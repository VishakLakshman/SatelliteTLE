from fastapi import APIRouter, WebSocket
from app.services.tle_loader import load_tle_csv
from app.services.propagator import propagate
from app.services.propagator import generate_orbit_points
from app.services.propagator import generate_bstar
import asyncio

router = APIRouter()

@router.websocket("/ws")
async def stream(websocket: WebSocket):
    await websocket.accept()
    data = load_tle_csv()

    count = 0

    while True:
        satellites = []
        for _, row in data.iterrows():
            pos = propagate(row['tle1'], row['tle2'])
            orbitline = generate_orbit_points(row['tle1'], row['tle2'])
            bstar = generate_bstar(row['tle1'], row['tle2'])
            #count +=1
            if pos is None:
                continue
            satellites.append({
                "id": row['id'],
                "name": row['name'],
                "color":row['color'],
                "position": pos,
                "bstar": bstar,
                "orbitline" : orbitline
            })

        await websocket.send_json(satellites)
        await asyncio.sleep(1)