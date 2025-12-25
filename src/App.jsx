import { Routes, Route } from 'react-router-dom'
import Home from './pages/Home'
import GiftOne from './pages/GiftOne'
import GiftTwo from './pages/GiftTwo'
import GiftThree from './pages/GiftThree'

function App() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/gift-1" element={<GiftOne />} />
      <Route path="/gift-2" element={<GiftTwo />} />
      <Route path="/gift-3" element={<GiftThree />} />
    </Routes>
  )
}

export default App
