import Timer from "./Timer";


function QuizCard({
  question,
  selectedAnswer,
  onAnswer,
  onNext,
  time,
  isLastQuestion,
}) {

  const timeUp =
    selectedAnswer === "__TIME_UP__";


  return (
    <article className="premium-question-card">


      {/* ==================================
          QUESTION HEADER
      ================================== */}

      <div className="card-header">

        <div className="card-topic">

          <span>
            TOPIC
          </span>

          <strong>
            {question.category}
          </strong>

        </div>


        <Timer
          time={time}
        />

      </div>


      {/* ==================================
          QUESTION
      ================================== */}

      <div className="question-copy">

        <h1>
          {question.question}
        </h1>

      </div>


      {/* ==================================
          ANSWERS
      ================================== */}

      <div className="answer-list">

        {question.options.map(
          (option, index) => {

            const isCorrect =
              option ===
              question.correctAnswer;


            const isSelected =
              option ===
              selectedAnswer;


            let optionClass =
              "answer-option";


            if (selectedAnswer) {

              if (isCorrect) {

                optionClass +=
                  " answer-correct";

              }

              if (
                isSelected &&
                !isCorrect
              ) {

                optionClass +=
                  " answer-wrong";

              }
            }


            return (

              <button
                key={option}
                className={optionClass}
                onClick={() =>
                  onAnswer(option)
                }
                disabled={
                  Boolean(selectedAnswer)
                }
              >

                <span className="answer-index">

                  {String.fromCharCode(
                    65 + index
                  )}

                </span>


                <span className="answer-text">

                  {option}

                </span>


                <span className="answer-result">

                  {selectedAnswer &&
                    isCorrect &&
                    "✓"}

                  {selectedAnswer &&
                    isSelected &&
                    !isCorrect &&
                    "×"}

                </span>

              </button>

            );
          }
        )}

      </div>


      {/* ==================================
          FEEDBACK
      ================================== */}

      <div className="question-feedback">

        {!selectedAnswer && (

          <span className="feedback-neutral">

            Select one answer

          </span>

        )}


        {timeUp && (

          <div className="feedback-content feedback-time">

            <strong>
              Time's up
            </strong>

            <span>
              The correct answer is highlighted.
            </span>

          </div>

        )}


        {selectedAnswer &&
          !timeUp &&
          selectedAnswer ===
            question.correctAnswer && (

          <div className="feedback-content feedback-success">

            <strong>
              Correct
            </strong>

            <span>
              Nice work. That's the right answer.
            </span>

          </div>

        )}


        {selectedAnswer &&
          !timeUp &&
          selectedAnswer !==
            question.correctAnswer && (

          <div className="feedback-content feedback-error">

            <strong>
              Not quite
            </strong>

            <span>
              The correct answer is highlighted above.
            </span>

          </div>

        )}

      </div>


      {/* ==================================
          CARD FOOTER
      ================================== */}

      <div className="card-footer">

        <div className="keyboard-hint">

          <span>
            {selectedAnswer
              ? "Answer locked"
              : "Choose an answer"}
          </span>

        </div>


        <button
          className="next-button"
          onClick={onNext}
          disabled={!selectedAnswer}
        >

          <span>
            {isLastQuestion
              ? "Finish Quiz"
              : "Next Question"}
          </span>

          <strong>
            →
          </strong>

        </button>

      </div>

    </article>
  );
}


export default QuizCard;