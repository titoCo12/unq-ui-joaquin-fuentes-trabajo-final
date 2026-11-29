import { useState } from 'react'
import './App.css'
import TitleArea from './layouts/TitleArea/TitleArea'
import GameArea from './layouts/GameArea/GameArea'

function App() {
  const [started, setStarted] = useState(false)

  return started
    ? <GameArea />
    : <TitleArea onStart={() => setStarted(true)} />
}

export default App