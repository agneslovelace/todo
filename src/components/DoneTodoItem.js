import "./TodoItem.css";

export default function DoneTodoItem({ todo, removeHandler }) {
  return (
    <>
      <p>Todo Item: {todo.name}</p>
      {removeHandler && <a onClick={removeHandler}>Remove</a>}
    </>
  );
}
