// =============================================
// STEP 1: Import required packages
// =============================================
const express = require("express");
const cors = require("cors");

// =============================================
// STEP 2: Create the Express app
// =============================================
const app = express();
const PORT = 5000;

// =============================================
// STEP 3: Middleware
// - express.json()  → lets us read JSON from requests
// - cors()          → allows React (port 5173) to talk to Express (port 5000)
// =============================================
app.use(express.json());
app.use(cors());

// =============================================
// STEP 4: In-memory data store (no database yet)
// In a real app, this would be a database like MongoDB or PostgreSQL
// =============================================
let todos = [
  { id: 1, text: "Learn Express.js", done: false },
  { id: 2, text: "Connect React to backend", done: false },
  { id: 3, text: "Build something awesome", done: false },
];
let nextId = 4; // auto-increment ID counter

// =============================================
// STEP 5: Routes (API Endpoints)
// =============================================

// GET /api/todos → Return all todos
app.get("/api/todos", (req, res) => {
  console.log("📥 GET /api/todos called");
  res.json(todos); // send the array as JSON
});

// POST /api/todos → Add a new todo
app.post("/api/todos", (req, res) => {
  console.log("📥 POST /api/todos called with:", req.body);

  const { text } = req.body; // get text from request body

  // Basic validation
  if (!text || text.trim() === "") {
    return res.status(400).json({ error: "Todo text is required" });
  }

  const newTodo = { id: nextId++, text: text.trim(), done: false };
  todos.push(newTodo);

  res.status(201).json(newTodo); // 201 = Created
});

// PATCH /api/todos/:id → Toggle done/undone
app.patch("/api/todos/:id", (req, res) => {
  const id = parseInt(req.params.id); // get :id from URL
  console.log(`📥 PATCH /api/todos/${id} called`);

  const todo = todos.find((t) => t.id === id);
  if (!todo) {
    return res.status(404).json({ error: "Todo not found" });
  }

  todo.done = !todo.done; // toggle
  res.json(todo);
});

// DELETE /api/todos/:id → Delete a todo
app.delete("/api/todos/:id", (req, res) => {
  const id = parseInt(req.params.id);
  console.log(`📥 DELETE /api/todos/${id} called`);

  const index = todos.findIndex((t) => t.id === id);
  if (index === -1) {
    return res.status(404).json({ error: "Todo not found" });
  }

  todos.splice(index, 1); // remove from array
  res.json({ message: "Deleted successfully" });
});

// =============================================
// STEP 6: Start the server
// =============================================
app.listen(PORT, () => {
  console.log(`✅ Backend running at http://localhost:${PORT}`);
  console.log(`📋 Try: http://localhost:${PORT}/api/todos`);
});
