import { Route, Routes } from 'react-router-dom'
import BengaliGuideLanding from './pages/LandingPage.jsx'

const App = () => {
  return (
    <Routes>
      <Route path="/" element={<BengaliGuideLanding />} />
    </Routes>
  )
}

export default App