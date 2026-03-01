import { useState } from 'react'
import useWS from './services/ws'
import MainLayout from './layout/MainLayout'

export default function App() {
  const sats = useWS()
  const [selected, setSelected] = useState(null)

  return (
    <MainLayout
      sats={sats}
      selected={selected}
      setSelected={setSelected}
    />
  )
}
