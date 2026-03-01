import Satellite from './Satellite'
import OrbitLine from './OrbitLine'
import { Fragment } from 'react'

export default function SatelliteLayer({ sats, onSelect }) {
  return (
    <>
      {sats.map((s) => (
        <Fragment key={s.id}>
          <Satellite data={s} onClick={onSelect} />
          <OrbitLine data={s} />
        </Fragment>
      ))}
    </>
  )
}