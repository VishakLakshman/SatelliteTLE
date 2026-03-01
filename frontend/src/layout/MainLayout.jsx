import ControlPanel from './ControlPanel'
import Sidebar from './Sidebar.jsx'
import SpaceScene from '../scene/SpaceScene.jsx'

export default function MainLayout({ sats, selected, setSelected }) {

  return (
    <div className="app-container">
        <div style={{ width: '100vw', height: '100vh', overflow: 'hidden' }}>
      <SpaceScene sats={sats} onSelect={setSelected}/>
      <ControlPanel />
      <Sidebar satellite={selected}/>
        </div>
      </div>
  )
}