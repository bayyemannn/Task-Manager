function TaskItem({ task, onComplete, onDelete }) {
  return (
    <div className={`task-item ${task.priority.toLowerCase()}-priority`}>
      <input
        type="checkbox"
        checked={task.completed}
        onChange={() => onComplete(task.id)}
      />

      <span className={`task-title ${task.completed ? "completed" : ""}`}>
        {task.title}
      </span>

      <span className="priority-label">{task.priority}</span>

      <button onClick={() => onDelete(task.id)}>
        Delete
      </button>
    </div>
  );
}

export default TaskItem;