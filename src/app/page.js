"use client";
import Input from "./input";
import { useState, useEffect } from "react";

export default function Home() {
  const [seconds, setSeconds] = useState(0);
  const [minutes, setMinutes] = useState(0);
  const [timerStarted, setTimerStarted] = useState(false);
  const [initialMinutes, setInitialMinutes] = useState(0);
  const [initialSeconds, setInitialSeconds] = useState(0);


  useEffect(() => {
    let interval = null;

    if (timerStarted) {
      interval = setInterval(() => {
        if (seconds > 0) {
          setSeconds((prev) => prev - 1);
        }
        else if (seconds === 0 && minutes > 0) {
          setMinutes((prev) => prev - 1);
          setSeconds(59);
        }
        else {
          setTimerStarted(false);
          clearInterval(interval);
        }
      }, 1000);
    } else {
      clearInterval(interval);
    }

    return () => clearInterval(interval);
  }, [timerStarted, seconds, minutes]);


  return (
    <div>
      <Input setSeconds={setSeconds} setMinutes={setMinutes} setTimerStarted={setTimerStarted} seconds={seconds} minutes={minutes} setInitialMinutes={setInitialMinutes} setInitialSeconds={setInitialSeconds} initialMinutes={initialMinutes} initialSeconds={initialSeconds} timerStarted={timerStarted} />
    </div>
  );
}
