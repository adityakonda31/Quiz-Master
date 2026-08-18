function StartScreen({ onStart }) {
  return (
    <div className="start-screen">

      <div className="hero-icon">
        🧠
      </div>

      <span className="badge">
        QUIZ MASTER
      </span>

      <h1>
        Test Your
        <span> Knowledge</span>
      </h1>

      <p>
        Challenge yourself with fresh questions every time.
        Choose your preferences and start your quiz.
      </p>

      <div className="feature-grid">

        <div className="feature-card">
          <span>🎲</span>
          <strong>Fresh Questions</strong>
          <small>New questions every attempt</small>
        </div>

        <div className="feature-card">
          <span>🎯</span>
          <strong>Multiple Topics</strong>
          <small>Choose your favorite category</small>
        </div>

        <div className="feature-card">
          <span>⚡</span>
          <strong>Timed Quiz</strong>
          <small>Challenge yourself</small>
        </div>

      </div>

      <button
        className="start-btn"
        onClick={onStart}
      >
        Configure Quiz
        <span>→</span>
      </button>

    </div>
  );
}

export default StartScreen;