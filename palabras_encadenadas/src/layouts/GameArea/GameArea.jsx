import { useState, useCallback } from 'react'
import './GameArea.css'
import Timer from '../../components/Timer/Timer'
import Input from '../../components/Input/Input'
import Score from '../../components/Score/Score'

function GameArea() {
  const [finish, setFinish] = useState(false)

  const handleFinish = useCallback(() => setFinish(true), [])

  return (
    <section className="game-area">
      <Timer onFinish={handleFinish} />
      <Input finish={finish} />
      <Score />
    </section>
  )
}

export default GameArea