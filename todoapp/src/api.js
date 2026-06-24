// =============================================
// api.js — All API calls live here
// =============================================
// BASE URL: because vite.config.js has a proxy,
// we just write "/api/..." and it forwards to Express.
// In production you'd write the full URL:
// const BASE = "https://yourserver.com"
// =============================================

const BASE = "/api";

// LESSON 1: GET — Fetch all todos from the backend
export async function fetchTodos() {
  const response = await fetch(`${BASE}/todos`);
  // fetch() returns a Response object — we call .json() to get the data
  const data = await response.json();
  return data;
}

// LESSON 2: POST — Send a new todo to the backend
export async function addTodo(text) {
  const response = await fetch(`${BASE}/todos`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json", // tell server we're sending JSON
    },
    body: JSON.stringify({ text }), // convert JS object → JSON string
  });
  const data = await response.json();
  return data;
}

// LESSON 3: PATCH — Toggle a todo's done status
export async function toggleTodo(id) {
  const response = await fetch(`${BASE}/todos/${id}`, {
    method: "PATCH",
  });
  const data = await response.json();
  return data;
}

// LESSON 4: DELETE — Remove a todo
export async function deleteTodo(id) {
  const response = await fetch(`${BASE}/todos/${id}`, {
    method: "DELETE",
  });
  const data = await response.json();
  return data;
}
