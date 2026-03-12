import React, { useState } from "react";
import { getQuizzes } from "../utils/storage";
import TakeQuiz from "./TakeQuiz";

export default function QuizList({ user }) {

 const quizzes = getQuizzes();
 const [selectedQuiz,setSelectedQuiz] = useState(null);

 if(selectedQuiz){
   return <TakeQuiz quiz={selectedQuiz} user={user}/>
 }

 return(

 <div>

 <h2>Available Quizzes</h2>

 {quizzes.length === 0 && <p>No quizzes available</p>}

 {quizzes.map((quiz)=>(
   <div key={quiz.id}>

     <h3>{quiz.title}</h3>

     <button onClick={()=>setSelectedQuiz(quiz)}>
       Start Quiz
     </button>

   </div>
 ))}

 </div>

 )
}