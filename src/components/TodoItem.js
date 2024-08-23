import "./TodoItem.css";

export default function TodoItem({ name, markAsDoneHandler, removeHandler }) {
  return (
    <>
      <p>Todo Item: {name}</p>
      {markAsDoneHandler && <a onClick={markAsDoneHandler}>Done</a>} &nbsp;
      {removeHandler && <a onClick={removeHandler}>Remove</a>}
    </>
  );
}
