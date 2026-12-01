import { useState } from 'react'
import './App.css'
import TitleArea from './screens/TitleArea/TitleArea'
import GameArea from './screens/GameArea/GameArea'

function App() {
  const [started, setStarted] = useState(false)
  const [round, setRound] = useState(0);

  return started
    ? <GameArea key={round} onRetry={() => setRound(prev => prev + 1)} />
    : <TitleArea onStart={() => setStarted(true)} />
}

export default App