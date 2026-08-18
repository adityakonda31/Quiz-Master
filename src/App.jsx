import { useEffect, useState } from "react";

import StartScreen from "./components/StartScreen";
import QuizSetup from "./components/QuizSetup";
import LoadingScreen from "./components/LoadingScreen";
import QuizCard from "./components/QuizCard";
import ResultScreen from "./components/ResultScreen";

import { fetchQuizQuestions } from "./services/quizApi";


function shuffleArray(array) {
  const shuffled = [...array];

  for (let i = shuffled.length - 1; i > 0; i--) {
    const randomIndex = Math.floor(
      Math.random() * (i + 1)
    );

    [shuffled[i], shuffled[randomIndex]] = [
      shuffled[randomIndex],
      shuffled[i],
    ];
  }

  return shuffled;
}


function prepareQuestions(rawQuestions) {
  return rawQuestions.map((question) => ({
    ...question,

    options: shuffleArray([
      question.correctAnswer,
      ...question.incorrectAnswers,
    ]),
  }));
}


function App() {

  const [screen, setScreen] = useState("start");

  const [questions, setQuestions] = useState([]);

  const [currentQuestion, setCurrentQuestion] =
    useState(0);

  const [selectedAnswer, setSelectedAnswer] =
    useState(null);

  const [score, setScore] = useState(0);

  const [time, setTime] = useState(15);

  const [error, setError] = useState("");


  /*
  ==========================================
  START QUIZ
  ==========================================
  */

  async function startQuiz(settings) {

    setError("");

    setScreen("loading");

    try {

      const fetchedQuestions =
        await fetchQuizQuestions(settings);

      const preparedQuestions =
        prepareQuestions(fetchedQuestions);

      setQuestions(preparedQuestions);

      setCurrentQuestion(0);

      setSelectedAnswer(null);

      setScore(0);

      setTime(15);

      setScreen("quiz");

    } catch (error) {

      console.error(error);

      setError(
        error.message ||
        "Something went wrong while loading questions."
      );

      setScreen("setup");
    }
  }


  /*
  ==========================================
  TIMER
  ==========================================
  */

  useEffect(() => {

    if (screen !== "quiz") {
      return;
    }

    /*
      Once the user has answered,
      stop the timer.
    */

    if (selectedAnswer) {
      return;
    }


    const timer = setInterval(() => {

      setTime((previousTime) => {

        if (previousTime <= 1) {

          /*
            Time is over.

            We don't automatically move
            to the next question.

            Instead we simply mark the
            question as unanswered/expired
            and allow the user to continue.
          */

          setSelectedAnswer("__TIME_UP__");

          return 0;
        }

        return previousTime - 1;
      });

    }, 1000);


    return () => {
      clearInterval(timer);
    };

  }, [
    screen,
    selectedAnswer,
    currentQuestion,
  ]);


  /*
  ==========================================
  ANSWER
  ==========================================
  */

  function handleAnswer(answer) {

    if (selectedAnswer) {
      return;
    }


    setSelectedAnswer(answer);


    if (
      answer ===
      questions[currentQuestion].correctAnswer
    ) {

      setScore(
        (previousScore) =>
          previousScore + 1
      );
    }
  }


  /*
  ==========================================
  NEXT QUESTION
  ==========================================
  */

  function goToNextQuestion() {

    if (!selectedAnswer) {
      return;
    }


    if (
      currentQuestion ===
      questions.length - 1
    ) {

      setScreen("result");

      return;
    }


    setCurrentQuestion(
      (previous) =>
        previous + 1
    );

    setSelectedAnswer(null);

    setTime(15);

    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  }


  /*
  ==========================================
  NEW QUIZ
  ==========================================
  */

  function newQuiz() {

    setQuestions([]);

    setCurrentQuestion(0);

    setSelectedAnswer(null);

    setScore(0);

    setTime(15);

    setError("");

    setScreen("setup");
  }


  /*
  ==========================================
  START SCREEN
  ==========================================
  */

  if (screen === "start") {

    return (
      <div className="app">

        <StartScreen
          onStart={() =>
            setScreen("setup")
          }
        />

      </div>
    );
  }


  /*
  ==========================================
  SETUP SCREEN
  ==========================================
  */

  if (screen === "setup") {

    return (
      <div className="app">

        <QuizSetup
          onStart={startQuiz}
          loading={false}
        />

        {error && (
          <div className="error-box">
            <span>!</span>

            {error}
          </div>
        )}

      </div>
    );
  }


  /*
  ==========================================
  LOADING
  ==========================================
  */

  if (screen === "loading") {

    return (
      <div className="app">

        <LoadingScreen />

      </div>
    );
  }


  /*
  ==========================================
  RESULT
  ==========================================
  */

  if (screen === "result") {

    return (
      <div className="app">

        <ResultScreen
          score={score}
          total={questions.length}
          onRestart={newQuiz}
        />

      </div>
    );
  }


  /*
  ==========================================
  CURRENT QUESTION
  ==========================================
  */

  const current =
    questions[currentQuestion];


  const isLastQuestion =
    currentQuestion ===
    questions.length - 1;


  return (
    <div className="quiz-app">

      {/* ==================================
          HEADER
      ================================== */}

      <header className="quiz-topbar">

        <div className="brand">

          <div className="brand-mark">
            QM
          </div>

          <div className="brand-copy">

            <strong>
              QuizMaster
            </strong>

            <span>
              Knowledge, one question at a time.
            </span>

          </div>

        </div>


        <div className="topbar-right">

          <div className="category-label">
            {current.category}
          </div>

          <div className="score-display">

            <span>
              SCORE
            </span>

            <strong>
              {score}
            </strong>

          </div>

        </div>

      </header>


      {/* ==================================
          MAIN QUIZ AREA
      ================================== */}

      <main className="quiz-layout">


        {/* ==================================
            LEFT QUESTION RAIL
        ================================== */}

        <aside className="question-rail">

          <div className="rail-heading">

            <span>
              QUIZ
            </span>

            <strong>
              {questions.length}
            </strong>

          </div>


          <div className="rail-line" />


          <div className="question-list">

            {questions.map(
              (question, index) => {

                const isCurrent =
                  index === currentQuestion;

                const isCompleted =
                  index < currentQuestion;

                return (

                  <div
                    key={index}
                    className={`
                      rail-question
                      ${
                        isCurrent
                          ? "current"
                          : ""
                      }
                      ${
                        isCompleted
                          ? "completed"
                          : ""
                      }
                    `}
                  >

                    <span className="rail-number">

                      {String(index + 1)
                        .padStart(2, "0")}

                    </span>


                    <span className="rail-status">

                      {isCompleted
                        ? "✓"
                        : isCurrent
                        ? "—"
                        : ""
                      }

                    </span>

                  </div>
                );
              }
            )}

          </div>


          <div className="rail-footer">

            <span>
              PROGRESS
            </span>

            <strong>
              {String(currentQuestion + 1)
                .padStart(2, "0")}
              {" "}
              /
              {" "}
              {String(questions.length)
                .padStart(2, "0")}
            </strong>

          </div>

        </aside>


        {/* ==================================
            QUESTION CONTENT
        ================================== */}

        <section className="question-area">

          <div className="question-topline">

            <div>

              <span className="eyebrow">
                QUESTION
              </span>

              <strong className="question-count-large">
                {String(currentQuestion + 1)
                  .padStart(2, "0")}
              </strong>

            </div>


            <div className="question-meta">

              <span>
                {current.difficulty}
              </span>

              <span className="meta-dot">
                •
              </span>

              <span>
                15 sec
              </span>

            </div>

          </div>


          <div className="question-rule" />


          <QuizCard
            question={current}
            selectedAnswer={selectedAnswer}
            onAnswer={handleAnswer}
            onNext={goToNextQuestion}
            time={time}
            isLastQuestion={isLastQuestion}
          />

        </section>

      </main>


      {/* ==================================
          FOOTER
      ================================== */}

      <footer className="quiz-footer">

        <span>
          QuizMaster
        </span>

        <span className="footer-separator">
          /
        </span>

        <span>
          Fresh questions from Open Trivia DB
        </span>

      </footer>

    </div>
  );
}


export default App;