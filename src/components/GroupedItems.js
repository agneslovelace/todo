import DoneTodoItem from "./DoneTodoItem";

const GroupedItems = ({ groupedItems, removeHandler }) => {
    return (
      <div>
        {Object.keys(groupedItems).map(date => (
          <div key={date}>
            <h3 className="date">Date: {date}</h3>
              {groupedItems[date].map((item, index) => (
                <DoneTodoItem key={index} todo={item} removeHandler={() => removeHandler(index)}>{item.name}</DoneTodoItem>
              ))}
          </div>
        ))}
      </div>
    );
  };
  
  export default GroupedItems;