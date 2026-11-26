import {useState, useEffect} from 'react'
import './Timer.css';

function Timer({onFinish}) {
  const [timeLeft, setTimeLeft] = useState(15)

  useEffect(() => {
    if (timeLeft === 0) {
      onFinish?.();
      return;
    }
    const id = setTimeout(() => setTimeLeft((t) => t - 1), 1000);
    return () => clearTimeout(id);
  }, [timeLeft, onFinish]);

  return (
    <div className="timer">
      <span className={timeLeft <= 5 ? 'danger':''}>
        {String(timeLeft).padStart(2, '0')}
      </span>
    </div>
  );
}

export default Timer