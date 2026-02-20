import React, { useContext, useMemo } from "react";
import TaskCard from "../TaskCard/TaskCard";
import { TaskContext } from "../../context/TaskContext";
import "./Column.css";

export default function Column({ column }) {
  const { tasks, dispatch } = useContext(TaskContext);

  // Filter tasks for this column
  const filteredTasks = useMemo(
    () => tasks.filter((task) => task.status === column.id),
    [tasks, column.id]
  );

  const handleDrop = (e) => {
    const taskId = e.dataTransfer.getData("taskId");
    dispatch({
      type: "MOVE_TASK",
      payload: { id: taskId, status: column.id },
    });
  };

  // Render only first 50 tasks for performance
  const tasksToRender = filteredTasks.slice(0, 50);

  // Add Task handler
  const handleAddTask = () => {
    dispatch({
      type: "ADD_TASK",
      payload: {
        id: Date.now().toString(),
        title: "New Task",
        description: "Description",
        status: column.id,
      },
    });
  };

  return (
    <div
      className="column"
      onDragOver={(e) => e.preventDefault()}
      onDrop={handleDrop}
    >
      <h3>{column.title}</h3>

      {/* Add Task Button */}
      <button className="add-task-btn" onClick={handleAddTask}>
        + Add Task
      </button>

      <div className="task-list">
        {tasksToRender.map((task) => (
          <TaskCard key={task.id} task={task} />
        ))}
        {filteredTasks.length > 50 && (
          <p style={{ textAlign: "center", color: "#555" }}>
            +{filteredTasks.length - 50} more...
          </p>
        )}
      </div>
    </div>
  );
}
