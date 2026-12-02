import { useState, useEffect } from 'react'
import './App.css'
import TitleArea from './screens/TitleArea/TitleArea'
import GameArea from './screens/GameArea/GameArea'

function App() {
  const [started, setStarted] = useState(
    () => sessionStorage.getItem('started') === 'true'
  );
  const [round, setRound] = useState(0);

  useEffect(() => {
    sessionStorage.setItem('started', started);
  }, [started]);

  return started 
    ? <GameArea
        key={round}
        onRetry={() => setRound(prev => prev + 1)}
        onMenu={() => setStarted(false)}
      />
    : <TitleArea onStart={() => setStarted(true)} />
}

export default App