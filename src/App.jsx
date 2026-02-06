import { useState } from 'react'
import './App.css'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import Home from './pages/Home'
import WaterWellScreens from './pages/WaterWellScreens'
import WedgeWireScreenTube from './pages/WedgeWireScreenTube'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
     <BrowserRouter>
      <Routes>
        <Route path='/' element={<Home/>}></Route>
        <Route path='/water-well-screens' element={<WaterWellScreens/>}></Route>
        <Route path='/wedge-wire-screen-tube' element={<WedgeWireScreenTube/>}></Route>
      </Routes>
     </BrowserRouter>
    </>
  )
}

export default App
