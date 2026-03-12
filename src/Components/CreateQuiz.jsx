import React, { useState } from "react";
import { getQuizzes, saveQuizzes } from "../utils/storage";
import "./CreateQuiz.css";
import AddQuestion from "./AddQuestion";
export default function CreateQuiz() {

 const [title,setTitle] = useState("");
 const [quizzes,setQuizzes] = useState(getQuizzes());
 const [selectedQuiz,setSelectedQuiz] = useState(null);

 const createQuiz = () => {

   const newQuiz = {
     id: Date.now(),
     title,
     questions:[]
   };

   const updated=[...quizzes,newQuiz];

   setQuizzes(updated);
   saveQuizzes(updated);
   setTitle("");
 };

 const selectQuiz=(quiz)=>{
   setSelectedQuiz(quiz);
 };

 return(

 <div className="create-container">

 <h2>Create Quiz</h2>

 <input
   className="quiz-input"
   placeholder="Quiz Title"
   value={title}
   onChange={(e)=>setTitle(e.target.value)}
 />

 <button className="add-btn" onClick={createQuiz}>
 Create Quiz
 </button>

 <h3>Available Quizzes</h3>

 {quizzes.map(q=>(
   <div key={q.id}>
     {q.title}
     <button onClick={()=>selectQuiz(q)}>Add Questions</button>
   </div>
 ))}

 {selectedQuiz && <AddQuestion quiz={selectedQuiz} quizzes={quizzes} setQuizzes={setQuizzes}/>}

 </div>

 )
}