function ResultScreen({
  score,
  total,
  onRestart,
}) {

  const percentage =
    Math.round((score / total) * 100);


  let message;

  if (percentage >= 90) {

    message =
      "Outstanding! You're a quiz master! 🏆";

  } else if (percentage >= 70) {

    message =
      "Great job! You know your stuff! 🎉";

  } else if (percentage >= 50) {

    message =
      "Good effort! Keep practicing! 💪";

  } else {

    message =
      "Keep learning and try again! 🚀";
  }


  return (
    <div className="result-screen">

      <div className="trophy">
        🏆
      </div>

      <span className="badge">
        QUIZ COMPLETED
      </span>

      <h1>
        Your Final Score
      </h1>


      <div className="score-circle">

        <div>

          <strong>
            {score}
          </strong>

          <span>
            / {total}
          </span>

        </div>

      </div>


      <h2>
        {percentage}%
      </h2>

      <p>
        {message}
      </p>


      <div className="result-stats">

        <div>

          <span>
            Correct
          </span>

          <strong>
            {score}
          </strong>

        </div>


        <div>

          <span>
            Wrong
          </span>

          <strong>
            {total - score}
          </strong>

        </div>


        <div>

          <span>
            Accuracy
          </span>

          <strong>
            {percentage}%
          </strong>

        </div>

      </div>


      <button
        className="start-btn"
        onClick={onRestart}
      >
        New Quiz
        <span>↻</span>
      </button>

    </div>
  );
}

export default ResultScreen;