import React, { useState, useMemo } from "react";
import "./../styles/App.css";

// Utility function to generate 50 initial tasks (25 completed, 25 active)
const initialTodos = () => {
  const todos = [];
  for (let i = 1; i <= 50; i++) {
    todos.push({
      id: i,
      text: `Todo ${i}`,
      completed: i <= 25,
    });
  }
  return todos;
};

// Artificial delay to simulate expensive filtering / computation
const filterTodos = (todos, tab) => {
  const startTime = performance.now();
  while (performance.now() - startTime < 300) {
    // Artificial 300ms slowdown
  }

  if (tab === "active") {
    return todos.filter((todo) => !todo.completed);
  } else if (tab === "completed") {
    return todos.filter((todo) => todo.completed);
  }
  return todos;
};

const App = () => {
  const [todos] = useState(initialTodos);
  const [tab, setTab] = useState("all");
  const [isDarkMode, setIsDarkMode] = useState(false);

  // useMemo ensures expensive filtering only recalculates when `tab` or `todos` changes,
  // preventing lag when toggling dark mode.
  const visibleTodos = useMemo(() => {
    return filterTodos(todos, tab);
  }, [todos, tab]);

  return (
    <div className={isDarkMode ? "dark-mode" : "light-mode"}>
      {/* Do not remove the main div */}
      <button onClick={() => setIsDarkMode(!isDarkMode)}>
        {isDarkMode ? "Light Mode" : "Dark Mode"}
      </button>

      <div>
        <button onClick={() => setTab("all")}>All</button>
        <button onClick={() => setTab("active")}>Active</button>
        <button onClick={() => setTab("completed")}>Completed</button>
      </div>

      <ul>
        {visibleTodos.map((todo) => (
          <li
            key={todo.id}
            style={{
              textDecoration: todo.completed ? "line-through" : "none",
            }}
          >
            {todo.text}
          </li>
        ))}
      </ul>
    </div>
  );
};

export default App;