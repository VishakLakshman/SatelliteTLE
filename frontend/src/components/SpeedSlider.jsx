import { Slider, Typography } from '@mui/material'

export default function SpeedSlider({ speed, setSpeed }) {
  return (
    <>
      <Typography variant="caption">Simulation Speed</Typography>
      <Slider
        value={speed}
        min={1}
        max={200}
        step={1}
        onChange={(e, val) => setSpeed(val)}
      />
    </>
  )
}