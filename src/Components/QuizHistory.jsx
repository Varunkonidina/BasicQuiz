import React from "react";
import { getResults } from "../utils/storage";
import "./QuizeHistory.css";

export default function QuizHistory({ user }) {

 const results = getResults().filter(
   (r) => r.student === user.username
 );

 return (

 <div className="history-container">

 <h2>Your Quiz History</h2>

 {results.length === 0 && <p>No attempts yet</p>}

 {results.map((r, i) => (
   <div key={i} className="history-item">

     <p><strong>Quiz:</strong> {r.quizTitle}</p>
     <p><strong>Score:</strong> {r.score}/{r.total}</p>
     <p><strong>Date:</strong> {r.date}</p>

   </div>
 ))}

 </div>

 );
}
