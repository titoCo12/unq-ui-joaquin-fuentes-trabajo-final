import { useState } from 'react'
import './App.css'
import title from './assets/title.png'
import start from './assets/start.png'
import Timer from './components/Timer'

function App() {
  const [started, setStarted] = useState(false)

  return (
    <>
      {!started && (
        <section className="title-area">
          <img className="title" src={title} alt="Palabras Encadenadas" />
          <button className="start-button" onClick={() => setStarted(true)}>
            <img className="start-image" src={start} alt="Jugar" />
          </button>
        </section>
      )}

      {started && (
        <section className="game-area">
          <Timer />
          {}
        </section>
      )}
    </>
  )
}

export default App