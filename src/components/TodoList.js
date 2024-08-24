import TodoItem from "./TodoItem";

function TodoList({ todos, markAsDone, removeTodo }) {
  return (
    <div>
      {todos.map((todo, index) => (
        <TodoItem
          key={index}
          name={todo}
          markAsDoneHandler={() => markAsDone(index)}
          removeHandler={() => removeTodo(index)}
        />
      ))}
    </div>
  );
}

export default TodoList;