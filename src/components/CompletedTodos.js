import GroupedItems from "./GroupedItems";

function CompletedTodos({ doneTodos, removeCompleted, removeAllCompleted }) {
  const groupByDate = (items) => {
    return items.reduce((groups, item) => {
      const { dateCompleted } = item;
      if (!groups[dateCompleted]) {
        groups[dateCompleted] = [];
      }
      groups[dateCompleted].push(item);
      return groups;
    }, {});
  };

  const groupedItems = groupByDate(doneTodos);

  return (
    <div>
      {doneTodos.length > 0 && <h2>Completed</h2>}
      <GroupedItems groupedItems={groupedItems} removeHandler={removeCompleted} />
      {doneTodos.length > 0 && (
        <button className="remove-all" onClick={removeAllCompleted}>
          Удалить все выполненные
        </button>
      )}
    </div>
  );
}

export default CompletedTodos;