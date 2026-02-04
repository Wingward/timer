import styles from "./input.css";

const Input = ({ setSeconds, setMinutes, setTimerStarted, seconds, minutes, setInitialMinutes, setInitialSeconds, initialMinutes, initialSeconds, timerStarted }) => {
    return (
        <div className="container">
            <div className="inputs">

                <div>
                    <input
                        onKeyDown={(e) => {
                            const allowedKeys = ['0', '1', '2', '3', '4', '5', '6', '7', '8', '9', 'Backspace', 'Delete', 'Tab', 'ArrowLeft', 'ArrowRight'];

                            if (!allowedKeys.includes(e.key)) {
                                e.preventDefault();
                            }
                        }}

                        type="number" placeholder='Enter time in minutes'
                        value={minutes === 0 ? "" : minutes}
                        onChange={(e) => {
                            let val = Number(e.target.value);
                            if (val < 0) val = 0;
                            setMinutes(val);
                            setInitialMinutes(val);
                        }} />
                </div>
                <div>
                    <input
                        onKeyDown={(e) => {
                            const allowedKeys = ['0', '1', '2', '3', '4', '5', '6', '7', '8', '9', 'Backspace', 'Delete', 'Tab', 'ArrowLeft', 'ArrowRight'];

                            if (!allowedKeys.includes(e.key)) {
                                e.preventDefault();
                            }
                        }}

                        type="number" placeholder='Enter time in seconds'
                        value={seconds === 0 ? "" : seconds}
                        onChange={(e) => {
                            let val = Number(e.target.value);
                            if (val > 59) val = 59;
                            if (val < 0) val = 0;
                            setSeconds(val);
                            setInitialSeconds(val);
                        }} />
                </div>

            </div>
            <div className="buttons">
                <button onClick={() => {
                    setTimerStarted(true);
                    setSeconds(initialSeconds);
                    setMinutes(initialMinutes);
                }}>Start</button>
                <button onClick={() => setTimerStarted(!timerStarted)}>{timerStarted ? "Pause" : "Resume"}</button>
                <button onClick={() => {
                    setTimerStarted(false);
                    setSeconds(initialSeconds);
                    setMinutes(initialMinutes);
                }}>
                    Reset
                </button>
            </div>
            <div>
                <h1>{String(minutes).padStart(2, '0')}:{String(seconds).padStart(2, '0')}</h1>
            </div>
        </div >
    )
}

export default Input