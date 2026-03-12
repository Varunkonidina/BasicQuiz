import React,{useState} from "react";
import { saveQuizzes } from "../utils/storage";

export default function AddQuestion({quiz,quizzes,setQuizzes}){

 const [question,setQuestion]=useState("");
 const [options,setOptions]=useState(["","","",""]);
 const [answer,setAnswer]=useState("");

 const addQuestion=()=>{

  const updated=quizzes.map(q=>{

    if(q.id===quiz.id){

      q.questions.push({
        question,
        options,
        answer
      });

    }

    return q;

  });

  setQuizzes(updated);
  saveQuizzes(updated);

  setQuestion("");
  setOptions(["","","",""]);
  setAnswer("");

 };

 return(

 <div>

 <h3>Add Question</h3>

 <input
  placeholder="Question"
  value={question}
  onChange={(e)=>setQuestion(e.target.value)}
 />

 {options.map((op,i)=>(
  <input
   key={i}
   placeholder={"Option "+(i+1)}
   value={op}
   onChange={(e)=>{
    const newOps=[...options];
    newOps[i]=e.target.value;
    setOptions(newOps);
   }}
  />
 ))}

 <input
  placeholder="Correct Answer"
  value={answer}
  onChange={(e)=>setAnswer(e.target.value)}
 />

 <button onClick={addQuestion}>
 Add Question
 </button>

 </div>

 )
}