import { useState } from "react";

const TodoForm = ({onAdd}) => {
  const [task,setTask] = useState('');
  const handleSubmit = (e)=>{    
    e.preventDefault();
    const trimmed = task.trim();
    if( trimmed ){
      //할일 텍스트를 mainpage(부모)에 전달
      onAdd(task);
      setTask('');
    }
  }
  return (
    <div className="todo-form">
      <h2 className="todo">TODO LIST</h2>
    <form onSubmit={handleSubmit}>
      <input
        className="listinput" 
        type="text"
        value={task}
        onChange={(e)=>{setTask(e.target.value);}}
        placeholder="무엇을 계획하고 있나요?"
      />
    </form>
    </div>
  );
};

export default TodoForm;