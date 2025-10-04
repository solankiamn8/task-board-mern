// src/components/TaskCard.jsx
export default function TaskCard({ task }) {
    return (
      <div className="task-card">
        <h4>{task.title}</h4>
        <p>{task.description}</p>
        <small>Assigned to: {task.assignedTo?.name}</small>
      </div>
    );
  }
  