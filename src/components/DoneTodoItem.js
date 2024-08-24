import "./TodoItem.css";

export default function DoneTodoItem({ todo, removeHandler }) {
  return (
    <div className="todo-item completed">
      <span>{todo.name}</span>
      {removeHandler && <a onClick={removeHandler}>Remove</a>}
    </div>
  );
}
