import { useState, useCallback } from 'react'
import './App.css'
import title from './assets/title.png'
import start from './assets/start.png'
import Timer from './components/Timer'

function App() {
  const [started, setStarted] = useState(false);
  const [finish, setFinish] = useState(false);
  const handleFinish = useCallback(() => setFinish(true), [])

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
          <Timer onFinish={handleFinish}/>
          <div className='words-area'>
            <input 
              className='word-input' 
              disabled={finish} 
              autoFocus 
              autoComplete='off'
              placeholder= {finish? 'Score: 0' : '...'}
            />
          </div>
        </section>
      )}
    </>
  )
}

export default App