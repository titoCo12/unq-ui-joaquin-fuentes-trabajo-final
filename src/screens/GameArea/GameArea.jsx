import { useState, useCallback , useRef} from 'react';
import './GameArea.css';
import Timer from '../../components/Timer/Timer';
import Input from '../../components/Input/Input';
import Score from '../../components/Score/Score';
import UsedWords from '../../components/UsedWords/UsedWords';

function GameArea({onRetry, onMenu}) {
  const [finish, setFinish] = useState(false);
  const [cheated, setCheated] = useState(false);
  const finishedRef = useRef(false);
  const [score, setScore] = useState(0);
  const [time, setTime] = useState(15);
  const [isChecking, setIsChecking] = useState(false);

  const handleFinish = useCallback((isCheating) => {
    if (finishedRef.current) return;
    finishedRef.current = true;
    setFinish(true);
    setCheated(isCheating);
  }, []);
  const handleScoreChange = useCallback((value) => setScore(prev => prev + value), []);
  const handleTimeReset = () => setTime(15);
  const hasStarted = score > 0;
  const [words, setWords] = useState([]);
  const handleAddWord = (newWord) => setWords(prev => [...prev, newWord]);

  return (
    <section className="game-area">
      <button type="button" className="menu-button" onClick={onMenu}>
        {'<--'}
      </button>
      <div className="timer-area">
        <Timer 
          onFinish={handleFinish} 
          setTime={setTime} 
          time={time} 
          paused={!hasStarted || isChecking}
          hasStarted={hasStarted}
        />
        {finish && (
          <button type="button" className="retry-button" onClick={onRetry}>
            Reintentar
          </button>
        )}
      </div>
      <Input 
        finish={finish} 
        scoreChange={handleScoreChange} 
        resetTimer={handleTimeReset} 
        isChecking={isChecking}
        setIsChecking={setIsChecking}
        cheated={cheated}
        words={words}
        addWord={handleAddWord}
      />
      <div className="score-area">
      <Score value={score}/>
      {finish && <UsedWords words={words} />}
    </div>
    </section>
  )
}

export default GameArea;