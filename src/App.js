import "./App.css";
import { useState, useEffect } from "react";
import TodoItem from "./components/TodoItem";
import GroupedItems from "./components/GroupedItems";

function App() {
  const [newTodo, setNewTodo] = useState("");
  const [todos, setTodos] = useState([]);
  const [doneTodos, setDoneTodos] = useState([]);

  useEffect(() => {
    const savedTodos = JSON.parse(localStorage.getItem("todos"));
    const savedDoneTodos = JSON.parse(localStorage.getItem("doneTodos"));
    if (savedTodos) {
      setTodos(savedTodos);
    }
    if (savedDoneTodos) {
      setDoneTodos(savedDoneTodos);
    }
  }, []);

  useEffect(() => {
    localStorage.setItem("todos", JSON.stringify(todos));
  }, [todos]);

  useEffect(() => {
    localStorage.setItem("doneTodos", JSON.stringify(doneTodos));
  }, [doneTodos]);

  const addTodo = () => {
    setTodos((curr) => [...curr, newTodo]);
  };
  const markAsDone = (index) => {
    const todo = todos[index];
    setTodos((curr) => curr.filter((_, i) => i !== index));
    const doneTodo = {
      name: todo,
      dateCompleted: formatDate(new Date()),
    };
    setDoneTodos((curr) => [...curr, doneTodo]);
  };
  const remove = (index) => {
    setTodos((curr) => curr.filter((_, i) => i !== index));
  };
  const removeCompleted = (index) => {
    setDoneTodos((curr) => curr.filter((_, i) => i !== index));
  };
  const removeAllCompleted = () => {
    setDoneTodos([]);
  };

  const groupByDate = (items) => {
    return items.reduce((groups, item) => {
      const date = item.dateCompleted;
      if (!groups[date]) {
        groups[date] = [];
      }
      groups[date].push(item);
      return groups;
    }, {});
  };
  const formatDate = (date) => {
    const d = new Date(date);
    let month = "" + (d.getMonth() + 1);
    let day = "" + d.getDate();
    const year = d.getFullYear();

    if (month.length < 2) month = "0" + month;
    if (day.length < 2) day = "0" + day;

    return [year, month, day].join("-");
  };

  const groupedItems = groupByDate(doneTodos);

  return (
    <>
      <h1>To-Do List</h1>
      <div className="App">
        <div className="form">
          <input
            type="text"
            value={newTodo}
            onChange={(e) => setNewTodo(e.target.value)}
            placeholder="Add a todo"
            onKeyDown={(e) => {
              if (e.key === "Enter") {
                addTodo(e.target.value);
                setNewTodo("");
              }
            }}
          />
          <button className="add" onClick={addTodo}>
            Add
          </button>
        </div>
        {todos.map((todo, index) => {
          return (
            <TodoItem
              key={index}
              name={todo}
              markAsDoneHandler={() => markAsDone(index)}
              removeHandler={() => remove(index)}
            />
          );
        })}
        {doneTodos.length > 0 && <h2>Completed</h2>}
        <GroupedItems
          groupedItems={groupedItems}
          removeHandler={removeCompleted}
        />
        <br />
        {doneTodos.length > 0 && (
          <button className="remove-all" onClick={removeAllCompleted}>
            Удалить все выполненные
          </button>
        )}
      </div>
    </>
  );
}

export default App;
