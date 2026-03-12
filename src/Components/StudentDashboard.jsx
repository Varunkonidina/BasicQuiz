import React,{useEffect,useState} from "react"
import {getQuizzes} from "../utils/storage"

function StudentDashboard({startQuiz}){

const [quizzes,setQuizzes] = useState([])

useEffect(()=>{
setQuizzes(getQuizzes())
},[])

return(

<div>

<h2>Available Quizzes</h2>

{quizzes.map(q=>(
<div key={q.id}>

<h3>{q.title}</h3>

<button onClick={()=>startQuiz(q)}>Start Quiz</button>

</div>
))}

</div>

)

}

export default StudentDashboard