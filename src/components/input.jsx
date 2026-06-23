import { useState } from "react";

const Input = ({ onAddTask }) => {
  const [task, setTask] = useState("");

  const submitHandler = (e) => {
    e.preventDefault();

    if (task.trim() === "") return;

    onAddTask(task);
    setTask("");
  };

  return (
    <form onSubmit={submitHandler}>
      <input
        type="text"
        placeholder="Enter a task"
        value={task}
        onChange={(e) => setTask(e.target.value)}
      />

      <button type="submit">
        Add Task
      </button>
    </form>
  );
};

export default Input;