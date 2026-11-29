import {useState, useEffect} from 'react'
import './Timer.css';

function Timer({onFinish, setTime, time}) {

  useEffect(() => {

    if (time === 0) {
      onFinish?.();
      return;
    }
    const id = setTimeout(() => setTime((t) => t - 1), 1000);
    return () => clearTimeout(id);
  }, [time, onFinish, setTime]);

  useEffect(() => {
    const endTimer = () => setTime(0)
    const handleVisibility = () => {
      if (document.hidden) endTimer()
    }

    document.addEventListener('visibilitychange', handleVisibility)
    window.addEventListener('blur', endTimer)

    return () => {
      document.removeEventListener('visibilitychange', handleVisibility)
      window.removeEventListener('blur', endTimer)
    }
  }, [setTime])

  return (
    <div className="timer">
      <span className={time === 0 ? 'over' : time <= 5 ? 'danger': ''}>
        {String(time).padStart(2, '0')}
      </span>
    </div>
  );
}

export default Timer