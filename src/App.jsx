import { useState } from 'react'
import './App.css'
import TitleArea from './screens/TitleArea/TitleArea'
import GameArea from './screens/GameArea/GameArea'

function App() {
  const [started, setStarted] = useState(false)

  return started
    ? <GameArea />
    : <TitleArea onStart={() => setStarted(true)} />
}

export default App