import "./TodoItem.css";

export default function TodoItem({ name, markAsDoneHandler, removeHandler }) {
  return (
    <div className="todo-item">
      <span>{name}</span>
      {markAsDoneHandler && <a onClick={markAsDoneHandler}>Done</a>} &nbsp;
      {removeHandler && <a onClick={removeHandler}>Remove</a>}
    </div>
  );
}
