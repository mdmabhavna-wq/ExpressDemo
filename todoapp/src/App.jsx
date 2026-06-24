// =============================================
// App.jsx — Main component
// This is where we call our API functions
// and manage state
// =============================================
import { useState, useEffect } from "react";
import { fetchTodos, addTodo, toggleTodo, deleteTodo } from "./api";
import TodoItem from "./components/TodoItem";
import "./App.css";

export default function App() {
  // ---- STATE ----
  const [todos, setTodos] = useState([]);       // list from backend
  const [input, setInput] = useState("");        // input box value
  const [loading, setLoading] = useState(true);  // show loading spinner
  const [error, setError] = useState(null);      // show error message

  // =============================================
  // useEffect → runs once when component mounts
  // This is where we load data from the backend
  // =============================================
  useEffect(() => {
    loadTodos();
  }, []); // empty [] means "run once on mount"

  // LESSON 1: GET all todos
  async function loadTodos() {
    try {
      setLoading(true);
      setError(null);
      const data = await fetchTodos(); // call our api.js function
      setTodos(data);
    } catch (err) {
      setError("❌ Could not connect to backend. Is the server running?");
    } finally {
      setLoading(false);
    }
  }

  // LESSON 2: POST — add a new todo
  async function handleAdd() {
    if (!input.trim()) return; // don't add empty todos
    try {
      const newTodo = await addTodo(input); // send to backend
      setTodos([...todos, newTodo]);         // update local state
      setInput("");                          // clear input box
    } catch (err) {
      setError("❌ Failed to add todo.");
    }
  }

  // LESSON 3: PATCH — toggle done/undone
  async function handleToggle(id) {
    try {
      const updated = await toggleTodo(id); // backend flips the done flag
      // replace the old todo with the updated one
      setTodos(todos.map((t) => (t.id === id ? updated : t)));
    } catch (err) {
      setError("❌ Failed to update todo.");
    }
  }

  // LESSON 4: DELETE — remove a todo
  async function handleDelete(id) {
    try {
      await deleteTodo(id);
      setTodos(todos.filter((t) => t.id !== id)); // remove from local state
    } catch (err) {
      setError("❌ Failed to delete todo.");
    }
  }

  // Allow pressing Enter to add a todo
  function handleKeyDown(e) {
    if (e.key === "Enter") handleAdd();
  }

  const done = todos.filter((t) => t.done).length;

  // ---- RENDER ----
  return (
    <div className="container">
      <div className="card">
        {/* Header */}
        <div className="header">
          <h1>📝 Todo App</h1>
          <p className="subtitle">React + Express.js</p>
          {todos.length > 0 && (
            <p className="progress">{done} of {todos.length} done</p>
          )}
        </div>

        {/* Error banner */}
        {error && <div className="error-banner">{error}</div>}

        {/* Input row */}
        <div className="input-row">
          <input
            type="text"
            placeholder="Add a new todo..."
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={handleKeyDown}
            className="todo-input"
          />
          <button onClick={handleAdd} className="btn-add">Add</button>
        </div>

        {/* Todo list */}
        <div className="todo-list">
          {loading && <p className="status-text">⏳ Loading from backend...</p>}
          {!loading && todos.length === 0 && (
            <p className="status-text">No todos yet. Add one above!</p>
          )}
          {todos.map((todo) => (
            <TodoItem
              key={todo.id}
              todo={todo}
              onToggle={handleToggle}
              onDelete={handleDelete}
            />
          ))}
        </div>

        {/* Footer hint */}
        <p className="footer-hint">
          🔌 Data comes from <code>localhost:5000/api/todos</code>
        </p>
      </div>
    </div>
  );
}
