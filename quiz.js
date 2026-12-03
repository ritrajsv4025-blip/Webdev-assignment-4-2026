const quizQuestions = [
  { question: "Which keyword is used to declare a constant in JavaScript?", answer: "const" },
  { question: "What does 'DOM' stand for? (full form)", answer: "document object model" },
  { question: "Which method converts a string to lowercase?", answer: "tolowercase()" },
  { question: "Which built-in function shows a popup message box in the browser?", answer: "alert()" },
  { question: "What is the result of typeof []? (one word)", answer: "object" },
  { question: "Which loop is used when the number of iterations is known beforehand? (for / while)", answer: "for" }
];

function runQuiz() {
  let score = 0; 
  for (let i = 0; i < quizQuestions.length; i++) {
   
    let userInput = prompt(
      "Question " + (i + 1) + " of " + quizQuestions.length + ":\n" + quizQuestions[i].question
    );

    if (userInput === null) {
      userInput = "";
    }

    const userAnswer = userInput.toLowerCase().trim();
    const correctAnswer = quizQuestions[i].answer.toLowerCase().trim();

    if (userAnswer === correctAnswer) {
      score++;
      alert("✅ Correct! Well done.");
    } else {
      alert("❌ Wrong! The correct answer is: " + quizQuestions[i].answer);
    }
  }

  alert("🎉 Quiz Finished!\nYour score: " + score + " out of " + quizQuestions.length);
  console.log("Final Score: " + score + "/" + quizQuestions.length);
}

runQuiz();
