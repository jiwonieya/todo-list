const TodoList = ({ todos, onDelete, onToggle }) => {
  if (todos.length === 0) {
    return <p className="ment">할 일이 없습니다</p>;
  }
  return (
    <ul className="todo-list">
      {todos.map((item) => {
        return (
          <li key={item.id}>
            <input
              className="checkinput"
              type="checkbox"
              onChange={() => {
                onToggle(item.id);
              }}
              checked={item.done}
            />
            <span className="yourlist">
              {item.todo}
            </span>
            <button
              className="listbtn"
              onClick={() => {
                onDelete(item.id);
              }}
            >×</button>
          </li>
        );
      })}
    </ul>
  );
};

export default TodoList;
