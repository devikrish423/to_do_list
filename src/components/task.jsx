import Card from "./card";
import Input from "./input";
import { useState } from "react";

const initialTasks = [
  { id: 1, text: "Watch World Cup" },
  { id: 2, text: "Learn React" },
  { id: 3, text: "Buy Groceries" },
  { id: 4, text: "Read a Book" }
];

const Tasks = () => {
  const [tasks, setTasks] = useState(initialTasks);

  const addTaskHandler = (newTask) => {
    setTasks((prevTasks) => [
      ...prevTasks,
      {
        id: Math.random(),
        text: newTask
      }
    ]);
  };

  const deleteTaskHandler = (taskId) => {
    setTasks((prevTasks) =>
      prevTasks.filter((task) => task.id !== taskId)
    );
  };

  return (
    <div className="tasks">
      <Input onAddTask={addTaskHandler} />

      {tasks.map((task) => (
        <Card
          key={task.id}
          id={task.id}
          text={task.text}
          onDelete={deleteTaskHandler}
        />
      ))}
    </div>
  );
};

export default Tasks;