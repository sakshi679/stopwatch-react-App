import React, { useEffect, useState, useRef } from "react";

function App() {
  const [seconds, setSeconds] = useState(0);
  const [isRunning, setIsRunning] = useState(false);
  const [target, setTarget] = useState(10); // default target
  const intervalRef = useRef(null);

  const beep = () => {
    const audio = new Audio(
      "https://www.soundjay.com/button/beep-07.mp3"
    );
    audio.play();
  };

  useEffect(() => {
    if (isRunning) {
      intervalRef.current = setInterval(() => {
        setSeconds((prev) => prev + 1);
      }, 1000);
    }

    return () => clearInterval(intervalRef.current);
  }, [isRunning]);

  useEffect(() => {
    if (seconds === Number(target)) {
      beep();
      setIsRunning(false); // auto-stop when target reached
    }
  }, [seconds, target]);

  const handleStart = () => {
    if (!isRunning) {
      setIsRunning(true);
    }
  };

  const handleStop = () => {
    setIsRunning(false);
    clearInterval(intervalRef.current);
  };

  const handleReset = () => {
    handleStop();
    setSeconds(0);
  };

  const handleTargetChange = (e) => {
    setTarget(e.target.value);
  };

  return (
    <div style={{ textAlign: "center", padding: "40px", fontFamily: "sans-serif" }}>
      <h1>⏱ React Stopwatch</h1>

      <div style={{ fontSize: "48px", margin: "20px 0" }}>{seconds}s</div>

      <div style={{ marginBottom: "20px" }}>
        <label>🎯 Set Target (seconds): </label>
        <input
          type="number"
          value={target}
          onChange={handleTargetChange}
          style={{ padding: "6px", width: "80px" }}
        />
      </div>

      <div style={{ display: "flex", justifyContent: "center", gap: "10px" }}>
        <button onClick={handleStart} style={{ padding: "10px 20px" }}>▶️ Start</button>
        <button onClick={handleStop} style={{ padding: "10px 20px" }}>⏹ Stop</button>
        <button onClick={handleReset} style={{ padding: "10px 20px" }}>🔄 Reset</button>
      </div>
    </div>
  );
}

export default App;
