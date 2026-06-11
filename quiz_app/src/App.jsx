import { Routes, Route } from 'react-router-dom'
import { Scorepage } from './score'
import { Main_core } from './quiz_app'

function App() {
  return (
    <>
      <Routes>
        <Route path="/" element={<Main_core />} />
        <Route path="/score/:sc" element={<Scorepage />} />
      </Routes>
    </>
  )
}

export default App
