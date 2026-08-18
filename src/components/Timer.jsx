function Timer({ time }) {

  const danger = time <= 5;

  return (
    <div
      className={
        danger
          ? "timer danger"
          : "timer"
      }
    >

      <span className="timer-icon">
        ⏱️
      </span>

      <div>

        <small>
          Time Left
        </small>

        <strong>
          00:
          {time
            .toString()
            .padStart(2, "0")}
        </strong>

      </div>

    </div>
  );
}

export default Timer;