import {useState, useEffect} from 'react'
import './Timer.css';

function Timer({onFinish, setTime, time, paused, hasStarted}) {

  useEffect(() => {
    if (time === 0) {
      onFinish?.(false);
      return;
    }
    if (paused) return;

    const id = setTimeout(() => setTime((t) => t - 1), 1000);
    return () => clearTimeout(id);
  }, [time, paused, onFinish, setTime]);

  useEffect(() => {
    if (!hasStarted) return; // ignore leaving the window before the game starts

    const endTimer = () => {
      onFinish?.(true)
      setTime(0)
    }
    const handleVisibility = () => {
      if (document.hidden) endTimer()
    }

    document.addEventListener('visibilitychange', handleVisibility)
    window.addEventListener('blur', endTimer)

    return () => {
      document.removeEventListener('visibilitychange', handleVisibility)
      window.removeEventListener('blur', endTimer)
    }
  }, [hasStarted, setTime, onFinish])

  return (
    <div className="timer">
      <span className={time === 0 ? 'over' : time <= 5 ? 'danger': ''}>
        {String(time).padStart(2, '0')}
      </span>
    </div>
  );
}

export default Timer