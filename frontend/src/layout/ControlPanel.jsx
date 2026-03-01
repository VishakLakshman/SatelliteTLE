import SpeedSlider from '../components/SpeedSlider'
import ZoomControls from '../components/ZoomControls'
import { Paper } from '@mui/material'

export default function ControlPanel() {
  return (
    <Paper
      elevation={6}
      sx={{
        position: 'fixed',
        right: 24,
        top: 80,
        padding: 2,
        width: 260,
        backdropFilter: 'blur(12px)',
        background: 'rgba(18, 24, 38, 0.85)'
      }}
    >
      <SpeedSlider />
      
    </Paper>
  )
}