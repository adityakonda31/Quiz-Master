import { useState } from "react";

function QuizSetup({ onStart, loading }) {

  const [category, setCategory] = useState("any");

  const [difficulty, setDifficulty] =
    useState("any");

  const [amount, setAmount] =
    useState(10);


  function handleSubmit(event) {

    event.preventDefault();

    onStart({
      category,
      difficulty,
      amount,
    });
  }


  return (
    <div className="setup-screen">

      <div className="setup-header">

        <div className="setup-icon">
          ⚙️
        </div>

        <span className="badge">
          QUIZ SETTINGS
        </span>

        <h1>
          Customize Your Quiz
        </h1>

        <p>
          Choose your topic, difficulty and
          number of questions.
        </p>

      </div>


      <form
        className="setup-card"
        onSubmit={handleSubmit}
      >

        {/* CATEGORY */}

        <div className="form-group">

          <label>
            📚 Category
          </label>

          <select
            value={category}
            onChange={(event) =>
              setCategory(event.target.value)
            }
          >

            <option value="any">
              Any Category
            </option>

            <option value="9">
              General Knowledge
            </option>

            <option value="18">
              Computers
            </option>

            <option value="19">
              Mathematics
            </option>

            <option value="21">
              Sports
            </option>

            <option value="22">
              Geography
            </option>

            <option value="23">
              History
            </option>

            <option value="11">
              Film
            </option>

            <option value="12">
              Music
            </option>

            <option value="15">
              Video Games
            </option>

            <option value="27">
              Animals
            </option>

            <option value="31">
              Anime & Manga
            </option>

          </select>

        </div>


        {/* DIFFICULTY */}

        <div className="form-group">

          <label>
            🎯 Difficulty
          </label>

          <div className="difficulty-buttons">

            <button
              type="button"
              className={
                difficulty === "any"
                  ? "difficulty active"
                  : "difficulty"
              }
              onClick={() =>
                setDifficulty("any")
              }
            >
              Any
            </button>

            <button
              type="button"
              className={
                difficulty === "easy"
                  ? "difficulty active easy"
                  : "difficulty"
              }
              onClick={() =>
                setDifficulty("easy")
              }
            >
              Easy
            </button>

            <button
              type="button"
              className={
                difficulty === "medium"
                  ? "difficulty active medium"
                  : "difficulty"
              }
              onClick={() =>
                setDifficulty("medium")
              }
            >
              Medium
            </button>

            <button
              type="button"
              className={
                difficulty === "hard"
                  ? "difficulty active hard"
                  : "difficulty"
              }
              onClick={() =>
                setDifficulty("hard")
              }
            >
              Hard
            </button>

          </div>

        </div>


        {/* QUESTIONS */}

        <div className="form-group">

          <label>
            📝 Number of Questions
          </label>

          <div className="question-count">

            {[5, 10, 15, 20].map((number) => (

              <button
                key={number}
                type="button"
                className={
                  amount === number
                    ? "count-btn active"
                    : "count-btn"
                }
                onClick={() =>
                  setAmount(number)
                }
              >
                {number}
              </button>

            ))}

          </div>

        </div>


        <button
          type="submit"
          className="start-btn setup-submit"
          disabled={loading}
        >

          {loading
            ? "Loading Questions..."
            : "Start Quiz →"
          }

        </button>

      </form>

    </div>
  );
}

export default QuizSetup;