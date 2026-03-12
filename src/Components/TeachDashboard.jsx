import React, {useState,useEffect} from "react";
import {getQuizzes,saveQuizzes} from "../utils/storage";

function TeacherDashboard(){

const [quizzes,setQuizzes] = useState([])
const [title,setTitle] = useState("")

useEffect(()=>{
setQuizzes(getQuizzes())
},[])

const createQuiz = () => {

const newQuiz = {
id:Date.now(),
title,
questions:[]
}

const updated = [...quizzes,newQuiz]

saveQuizzes(updated)
setQuizzes(updated)
setTitle("")

}

const deleteQuiz = (id) => {

const updated = quizzes.filter(q=>q.id!==id)

saveQuizzes(updated)
setQuizzes(updated)

}

return(

<div>

<h2>Teacher Dashboard</h2>

<input
placeholder="Quiz title"
value={title}
onChange={(e)=>setTitle(e.target.value)}
/>

<button onClick={createQuiz}>Create Quiz</button>

<ul>

{quizzes.map(q=>(
<li key={q.id}>

{q.title}

<button onClick={()=>deleteQuiz(q.id)}>Delete</button>

</li>
))}

</ul>

</div>

)

}

export default TeacherDashboard