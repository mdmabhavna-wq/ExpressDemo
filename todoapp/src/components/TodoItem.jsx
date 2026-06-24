import "./TodoItem.css";

// =============================================
// TodoItem.jsx — A single todo row
// Props:
//   todo     → { id, text, done }
//   onToggle → function to call when checkbox clicked
//   onDelete → function to call when delete clicked
// =============================================
export default function TodoItem({ todo, onToggle, onDelete }) {
  return (
    <div className={`todo-item ${todo.done ? "done" : ""}`}>
      {/* Checkbox → triggers PATCH request */}
      <input
        type="checkbox"
        checked={todo.done}
        onChange={() => onToggle(todo.id)}
        className="todo-checkbox"
      />
      {/* Todo text */}
      <span className="todo-text">{todo.text}</span>
      {/* Delete button → triggers DELETE request */}
      <button onClick={() => onDelete(todo.id)} className="btn-delete">✕</button>
    </div>
  );
}
