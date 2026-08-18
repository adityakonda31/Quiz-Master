const API_URL = "https://opentdb.com/api.php";

export async function fetchQuizQuestions({
  amount,
  category,
  difficulty,
}) {
  const params = new URLSearchParams();

  params.append("amount", amount);
  params.append("type", "multiple");
  params.append("encode", "url3986");

  if (category !== "any") {
    params.append("category", category);
  }

  if (difficulty !== "any") {
    params.append("difficulty", difficulty);
  }

  const url = `${API_URL}?${params.toString()}`;

  const response = await fetch(url);

  if (!response.ok) {
    throw new Error("Unable to connect to quiz server.");
  }

  const data = await response.json();

  /*
    Open Trivia DB response codes:

    0 = Success
    1 = Not enough questions
    2 = Invalid parameter
    3 = Token not found
    4 = Token empty
    5 = Rate limit
  */

  if (data.response_code !== 0) {
    if (data.response_code === 1) {
      throw new Error(
        "Not enough questions available for these settings."
      );
    }

    if (data.response_code === 5) {
      throw new Error(
        "Too many requests. Please wait a few seconds and try again."
      );
    }

    throw new Error(
      "The quiz API returned an error. Please try again."
    );
  }

  return data.results.map((item) => ({
    question: decodeURIComponent(item.question),
    correctAnswer: decodeURIComponent(item.correct_answer),
    incorrectAnswers: item.incorrect_answers.map(
      (answer) => decodeURIComponent(answer)
    ),
    difficulty: item.difficulty,
    category: decodeURIComponent(item.category),
  }));
}