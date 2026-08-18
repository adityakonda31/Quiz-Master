function LoadingScreen() {
  return (
    <div className="loading-screen">

      <div className="loader">
        🧠
      </div>

      <h2>
        Preparing Your Quiz
      </h2>

      <p>
        Fetching fresh questions...
      </p>

      <div className="loading-bar">
        <div></div>
      </div>

    </div>
  );
}

export default LoadingScreen;