import { useState } from "react";

function TodoForm({ addTodo }) {
  const [newTodo, setNewTodo] = useState("");

  const handleAddTodo = () => {
    if (newTodo.trim()) {
      addTodo(newTodo.trim());
      setNewTodo("");
    }
  };

  return (
    <div className="form">
      <input
        type="text"
        value={newTodo}
        onChange={(e) => setNewTodo(e.target.value)}
        placeholder="Add a todo"
        onKeyDown={(e) => {
          if (e.key === "Enter") handleAddTodo();
        }}
      />
      <button className="add" onClick={handleAddTodo}>
        Add
      </button>
    </div>
  );
}

export default TodoForm;