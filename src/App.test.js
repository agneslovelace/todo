import { render, screen, fireEvent, cleanup } from "@testing-library/react";
import App from "./App";
/* 
test('renders learn react link', () => {
  render(<App />);
  const linkElement = screen.getByText(/learn react/i);
  expect(linkElement).toBeInTheDocument();
}); */

describe("App Component", () => {
  test("не добавляет пустой todo item", () => {
    render(<App />);

    // Найти кнопку "Add"
    const addButton = screen.getByText(/Add/i);

    // Найти родительский контейнер для todo items
    const todoListContainer = screen.getByTestId("todo-list-container");

    // Получить начальную высоту контейнера
    const initialHeight = todoListContainer.clientHeight;

    // Нажать на кнопку "Add" без ввода текста
    fireEvent.click(addButton);

    // Проверить, что высота контейнера не изменилась
    expect(todoListContainer.clientHeight).toBe(initialHeight);
  });

  test("удаляет todo item и проверяет, что он больше не отображается", () => {
    render(<App />);

    // Найти поле ввода и кнопку "Add"
    const inputElement = screen.getByPlaceholderText(/Add a todo/i);
    const addButton = screen.getByText(/Add/i);

    // Ввести текст в поле ввода и добавить новый todo item
    fireEvent.change(inputElement, { target: { value: "Todo to be deleted" } });
    fireEvent.click(addButton);

    // Проверить, что новый todo item отображается
    const todoItem = screen.getByText(/Todo to be deleted/i);
    expect(todoItem).toBeInTheDocument();

    // Найти кнопку удаления для этого todo item
    const deleteButton = screen.getByText(/Remove/i);

    // Нажать кнопку удаления
    fireEvent.click(deleteButton);

    // Проверить, что todo item больше не отображается
    expect(todoItem).not.toBeInTheDocument();
  });

  test("добавляет новый todo item и отображает его", () => {
    render(<App />);

    // Найти поле ввода и кнопку "Add"
    const inputElement = screen.getByPlaceholderText(/Add a todo/i);
    const addButton = screen.getByText(/Add/i);

    // Ввести текст в поле ввода
    fireEvent.change(inputElement, { target: { value: "New Todo Item" } });

    // Нажать кнопку "Add"
    fireEvent.click(addButton);

    // Проверить, что новый todo item отображается
    const newTodoItem = screen.getByText(/New Todo Item/i);
    expect(newTodoItem).toBeInTheDocument();
  });
});
