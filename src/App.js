import React, { useState } from "react";
import Auth from "./components/Auth";
import Dashboard from "./pages/DashBoard";
import "./App.css";

function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  return (
    <div className="App">
      <h1>Authentication Page</h1>
      {isLoggedIn ? (
        <Dashboard />
      ) : (
        <Auth setIsLoggedIn={setIsLoggedIn} />
      )}
    </div>
  );
}

export default App;
