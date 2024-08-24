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
      // console.log("Загруженные todos:", savedTodos);
      setTodos(savedTodos);
    }
    if (savedDoneTodos) {
      // console.log("Загруженные doneTodos:", savedDoneTodos);
      setDoneTodos(savedDoneTodos);
    }
  }, []);

  useEffect(() => {
    // console.log("Сохранение todos:", todos);
    localStorage.setItem("todos", JSON.stringify(todos));
  }, [todos]);

  useEffect(() => {
    // console.log("Сохранение doneTodos:", doneTodos);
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

  console.log("groupedItems " + groupedItems);
  // console.log("doneTodos " + doneTodos);
  return (
    <div className="App">
      <input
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
      <button onClick={addTodo}>Add</button>
      <br />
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
      {doneTodos.length > 0 && <p>Completed</p>}
      <GroupedItems
        groupedItems={groupedItems}
        removeHandler={removeCompleted}
      />
      <br />
      {doneTodos.length > 0 && (
        <button onClick={removeAllCompleted}>Удалить все выполненные</button>
      )}
    </div>
  );
}

export default App;
