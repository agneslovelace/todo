import "./TodoItem.css";

export default function TodoItem({ name, markAsDoneHandler, removeHandler }) {
  return (
    <div className="todo-item">
      <span>{name}</span>
      {markAsDoneHandler && <a onClick={markAsDoneHandler} class="done">Done</a>} &nbsp;&nbsp;
      {removeHandler && <a onClick={removeHandler}>Remove</a>}
    </div>
  );
}
