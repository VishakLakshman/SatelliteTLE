import { Drawer } from '@mui/material'
import SatelliteCard from '../components/SatelliteCard'

export default function Sidebar({ selected }) {
  return (
    <Drawer
      anchor="left"
      open={!!selected}
      variant="persistent"
    >
      <SatelliteCard satellite={selected} />
    </Drawer>
  )
}