import "./App.css";
import { useState, useEffect, useCallback } from "react";
import TodoForm from "./components/TodoForm";
import TodoList from "./components/TodoList";
import CompletedTodos from "./components/CompletedTodos";

function App() {
  const initializeTodos = () => {
    const savedTodos = JSON.parse(localStorage.getItem("todos"));
    return savedTodos || [];
  };

  const initializeDoneTodos = () => {
    const savedDoneTodos = JSON.parse(localStorage.getItem("doneTodos"));
    return savedDoneTodos || [];
  };

  const [todos, setTodos] = useState(initializeTodos);
  const [doneTodos, setDoneTodos] = useState(initializeDoneTodos);

  useEffect(() => {
    localStorage.setItem("todos", JSON.stringify(todos));
  }, [todos]);

  useEffect(() => {
    localStorage.setItem("doneTodos", JSON.stringify(doneTodos));
  }, [doneTodos]);

  const addTodo = useCallback((newTodo) => {
    setTodos((curr) => [...curr, newTodo]);
  }, []);

  const markAsDone = useCallback(
    (index) => {
      const [todo] = todos.splice(index, 1);
      setTodos([...todos]);
      setDoneTodos((curr) => [
        ...curr,
        { name: todo, dateCompleted: formatDate(new Date()) },
      ]);
    },
    [todos]
  );

  const removeTodo = useCallback((index, isCompleted = false) => {
    if (isCompleted) {
      setDoneTodos((curr) => curr.filter((_, i) => i !== index));
    } else {
      setTodos((curr) => curr.filter((_, i) => i !== index));
    }
  }, []);

  const removeAllCompleted = useCallback(() => {
    setDoneTodos([]);
  }, []);

  const formatDate = useCallback((date) => {
    const d = new Date(date);
    const month = date.toLocaleString("default", { month: "short" });
    const day = String(d.getDate()).padStart(2, "0");
    return `${day}, ${month}`;
  }, []);

  return (
    <>
      <h1>To-Do List</h1>
      <div className="App">
        <TodoForm addTodo={addTodo} />
        <div data-testid="todo-list-container">
          <TodoList
            todos={todos}
            markAsDone={markAsDone}
            removeTodo={removeTodo}
          />
        </div>
        <CompletedTodos
          doneTodos={doneTodos}
          removeCompleted={(index) => removeTodo(index, true)}
          removeAllCompleted={removeAllCompleted}
        />
      </div>
    </>
  );
}

export default App;
