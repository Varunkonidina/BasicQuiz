import React, { useState, useEffect } from "react";
import Login from "./Components/Login";
import CreateQuiz from "./Components/CreateQuiz";
import History from "./Components/QuizHistory";
import QuizList from "./Components/QuizList";
import './App.css'

function App() {
  const [user, setUser] = useState(null);

  useEffect(() => {
    const users = localStorage.getItem("users");
    if (!users) {
      localStorage.setItem(
        "users",
        JSON.stringify([
          { username: "teacher", password: "123", role: "teacher" },
          { username: "student", password: "123", role: "student" }
        ])
      );
    }
  }, []);

  const logout = () => {
    setUser(null);
  };

  if (!user) return <Login setUser={setUser} />;

  return (
    <div className="app-container">
      <h1>Quiz App</h1>

      
      <button className="logout-btn" onClick={logout}>Logout</button>

      
      {user.role === "teacher" && <CreateQuiz />}

      
      {user.role === "student" && (
        <>
          <QuizList user={user} />
          <History user={user} />
        </>
      )}
    </div>
  );
}

export default App;