import { useEffect, useState } from 'react'

export default function useWS() {
    const [data, setData] = useState([])

    useEffect(() => {
        const ws = new WebSocket("ws://localhost:8000/ws")
        ws.onmessage = e => setData(JSON.parse(e.data))
        return () => ws.close()
    }, [])

    return data
}