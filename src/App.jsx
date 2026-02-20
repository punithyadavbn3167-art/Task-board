import React, { useContext } from "react";
import Board from "./components/Board/Board";
import { ThemeContext } from "./context/ThemeContext";
import "./App.css";

function App() {
  const { darkMode, toggleTheme } = useContext(ThemeContext);

  return (
    <div className={darkMode ? "app dark" : "app"}>
      <header>
        <h1>Task Board</h1>
        <button onClick={toggleTheme}>
          {darkMode ? "☀️ Light Mode" : "🌙 Dark Mode"}
        </button>
      </header>
      <Board />
    </div>
  );
}

export default App;
