import React, { useState } from "react";
import { getResults, saveResults } from "../utils/storage";

export default function TakeQuiz({ quiz, user }) {

 const [answers, setAnswers] = useState({});
 const [score, setScore] = useState(null);

 const submitQuiz = () => {

  let correct = 0;

  quiz.questions.forEach((q, index) => {
    if (answers[index] === q.answer) {
      correct++;
    }
  });

  const newResult = {
    student: user.username,
    quizTitle: quiz.title,
    score: correct,
    total: quiz.questions.length,
    date: new Date().toLocaleString()
  };

  const results = getResults();
  results.push(newResult);
  saveResults(results);

  setScore(correct);
 };

 return (

 <div className="quiz-container">

 <h2>{quiz.title}</h2>

 {quiz.questions.map((q, i) => (
   <div key={i} className="question-box">

     <p>{q.question}</p>

     {q.options.map((op, j) => (
       <div key={j} className="option">

         <input
           type="radio"
           name={i}
           value={op}
           onChange={(e) =>
             setAnswers({ ...answers, [i]: e.target.value })
           }
         />

         {op}

       </div>
     ))}

   </div>
 ))}

 <button className="submit-btn" onClick={submitQuiz}>
 Submit Quiz
 </button>

 {score !== null && (
   <h3>
     Score: {score} / {quiz.questions.length}
   </h3>
 )}

 </div>

 );
}