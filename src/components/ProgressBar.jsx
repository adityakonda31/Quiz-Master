function ProgressBar({ current, total }) {

  const progress =
    (current / total) * 100;

  return (
    <div className="progress-container">

      <div className="progress-info">

        <span>
          Question{" "}
          <strong>{current}</strong>
          {" "}of {total}
        </span>

        <span>
          {Math.round(progress)}%
        </span>

      </div>

      <div className="progress-track">

        <div
          className="progress-fill"
          style={{
            width: `${progress}%`,
          }}
        />

      </div>

    </div>
  );
}

export default ProgressBar;