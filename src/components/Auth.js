import React, { useState } from "react";
import "../App.css";

const Auth = () => {
  const [activeTab, setActiveTab] = useState("login");
  const [loginEmail, setLoginEmail] = useState("");
  const [loginPassword, setLoginPassword] = useState("");
  const [signupData, setSignupData] = useState({ name: "", email: "", password: "" });
  const [forgetEmail, setForgetEmail] = useState("");
  const [newPassword, setNewPassword] = useState("");

  // Signup handler with validation
  const handleSignup = () => {
    if (!signupData.name || !signupData.email || !signupData.password) {
      alert("All fields are required!");
      return;
    }

    const users = JSON.parse(localStorage.getItem("users")) || [];
    if (users.find(u => u.email === signupData.email)) {
      alert("Email already exists!");
      return;
    }
    users.push(signupData);
    localStorage.setItem("users", JSON.stringify(users));
    alert("Signup successful!");
    setActiveTab("login");
    setSignupData({ name: "", email: "", password: "" });
  };

  // Login handler with validation
  const handleLogin = () => {
    if (!loginEmail || !loginPassword) {
      alert("Email and Password are required!");
      return;
    }

    const users = JSON.parse(localStorage.getItem("users")) || [];
    const user = users.find(u => u.email === loginEmail && u.password === loginPassword);
    if (user) {
      alert(`Welcome ${user.name}!`);
      // login success action
    } else {
      alert("Invalid email or password!");
    }
  };

  // Forget Password handler with validation
  const handleForgetPassword = () => {
    if (!forgetEmail || !newPassword) {
      alert("All fields are required!");
      return;
    }

    const users = JSON.parse(localStorage.getItem("users")) || [];
    const userIndex = users.findIndex(u => u.email === forgetEmail);
    if (userIndex !== -1) {
      users[userIndex].password = newPassword;
      localStorage.setItem("users", JSON.stringify(users));
      alert("Password updated!");
      setActiveTab("login");
      setForgetEmail("");
      setNewPassword("");
    } else {
      alert("Email not found!");
    }
  };

  return (
    <div className="auth-container">
      <div className="tabs">
        <button onClick={() => setActiveTab("login")}>Login</button>
        <button onClick={() => setActiveTab("signup")}>Signup</button>
        <button onClick={() => setActiveTab("forget")}>Forget Password</button>
      </div>

      {activeTab === "login" && (
        <div className="form">
          <input type="email" placeholder="Email" value={loginEmail} onChange={(e) => setLoginEmail(e.target.value)} />
          <input type="password" placeholder="Password" value={loginPassword} onChange={(e) => setLoginPassword(e.target.value)} />
          <button onClick={handleLogin}>Login</button>
        </div>
      )}

      {activeTab === "signup" && (
        <div className="form">
          <input type="text" placeholder="Name" value={signupData.name} onChange={(e) => setSignupData({...signupData, name: e.target.value})} />
          <input type="email" placeholder="Email" value={signupData.email} onChange={(e) => setSignupData({...signupData, email: e.target.value})} />
          <input type="password" placeholder="Password" value={signupData.password} onChange={(e) => setSignupData({...signupData, password: e.target.value})} />
          <button onClick={handleSignup}>Signup</button>
        </div>
      )}

      {activeTab === "forget" && (
        <div className="form">
          <input type="email" placeholder="Enter your email" value={forgetEmail} onChange={(e) => setForgetEmail(e.target.value)} />
          <input type="password" placeholder="New Password" value={newPassword} onChange={(e) => setNewPassword(e.target.value)} />
          <button onClick={handleForgetPassword}>Reset Password</button>
        </div>
      )}
    </div>
  );
};

export default Auth;