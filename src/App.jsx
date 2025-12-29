import { use, useEffect, useState } from 'react';
import reactLogo from './assets/react.svg';
import viteLogo from '/vite.svg';
import './App.css';

function App() {
  const [isStart, setIsStart] = useState(false);
  const [isPause, setIsPause] = useState(false);
  const [hours, setHours] = useState(0);
  const [munites, setMinutes] = useState(0);
  const [seconds, setSeconds] = useState(0);
  const [timerId, setTimerId] = useState(0);

  const handleStart = () => {
    if (hours < 0 || munites < 0 || seconds < 0) {
      alert('Please enter valid time');
      return;
    } else {
      setIsStart(true);
    }
  };

  const handleReset = () => {
    setIsStart(false);
    resetTimer();
  };

  const handlePause = () => {
    setIsPause(true);
    clearInterval(timerId);
  };

  const handleResume = () => {
    setIsPause(false);
    runTimer(seconds, munites, hours);
  };

  const resetTimer = () => {
    setHours(0);
    setMinutes(0);
    setSeconds(0);
    clearInterval(tid);
  };

  const handleInput = (e) => {
    console.log(e.target.id, e.target.value);
    const value = parseInt(e.target.value);
    const id = e.target.id;

    if (id === 'hours') {
      setHours(value);
    } else if (id === 'minutes') {
      setMinutes(value);
    } else if (id === 'seconds') {
      setSeconds(value);
    }
  };

  const runTimer = (sec, min, hr, tid) => {
    if (sec > 0) {
      setSeconds((s) => s - 1);
    } else if (sec === 0 && min > 0) {
      setMinutes((m) => m - 1);
      setSeconds(59);
    } else {
      setHours((h) => h - 1);
      setMinutes(59);
      setSeconds(59);
    }

    if (sec === 0 && min === 0 && hr === 0) {
      resetTimer();
      alert('Timer completed');
    }
  };

  useEffect(() => {
    let tid;

    if (isStart) {
      tid = setInterval(() => {
        runTimer(seconds, munites, hours, tid);
      }, 1000);
      setTimerId(tid);
    }

    return () => {
      clearInterval(tid);
    };
  }, [isStart, hours, munites, seconds]);

  return (
    <>
      <div>
        <h1>Countdown Timer</h1>

        {!isStart && (
          <>
            <div className="input-container">
              <div className="input-box">
                <input
                  onChange={handleInput}
                  type="number"
                  id="hours"
                  placeholder="HH"
                />
                <input
                  onChange={handleInput}
                  type="number"
                  id="minutes"
                  placeholder="MM"
                />
                <input
                  onChange={handleInput}
                  type="number"
                  id="seconds"
                  placeholder="SS"
                />
              </div>
              <button onClick={handleStart} className="timer-button">
                Start
              </button>
            </div>
          </>
        )}

        {isStart && (
          <>
            <div className="show-container">
              <div className="timer-box">
                <div>{hours < 10 ? `0${hours}` : hours}</div>
                <span>:</span>
                <div>{munites < 10 ? `0${munites}` : munites}</div>
                <span>:</span>
                <div>{seconds < 10 ? `0${seconds}` : seconds}</div>
              </div>
            </div>

            <div className="action-box">
              {!isPause && (
                <button className="timer-button" onClick={handlePause}>
                  Pause
                </button>
              )}

              {isPause && (
                <button className="timer-button" onClick={handleResume}>
                  Resume
                </button>
              )}
              <button onClick={handleReset} className="timer-button">
                Reset
              </button>
            </div>
          </>
        )}
      </div>
    </>
  );
}

export default App;
