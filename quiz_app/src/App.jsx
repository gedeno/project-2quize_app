import { useState } from 'react'
import { Main_core } from './quiz_app'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <Main_core/>
    </>
  )
}

export default App
