import React, { useState } from "react";
import "./Login.css";

export default function Login({ setUser }) {

 const [username, setUsername] = useState("");
 const [password, setPassword] = useState("");
 const [role, setRole] = useState("student");

 const login = () => {
   // get stored users
   const users = JSON.parse(localStorage.getItem("users")) || [];

   // check if user exists
   const user = users.find(
     (u) => u.username === username && u.password === password && u.role === role
   );

   if (user) {
     setUser(user);
   } else {
     alert("Invalid username, password or role");
   }
 };

 return (
   <div className="login-container">
     <h2>Login</h2>

     <input
       className="login-input"
       placeholder="Username"
       value={username}
       onChange={(e) => setUsername(e.target.value)}
     />

     <input
       className="login-input"
       type="password"
       placeholder="Password"
       value={password}
       onChange={(e) => setPassword(e.target.value)}
     />

     <select
       className="login-select"
       value={role}
       onChange={(e) => setRole(e.target.value)}
     >
       <option value="student">Student</option>
       <option value="teacher">Teacher</option>
     </select>

     <button className="login-btn" onClick={login}>
       Login
     </button>
   </div>
 );
}