import { deleteTask, toggleTaskStatus } from '../services/api';

export default function TaskCard({ task, onTaskUpdated, onTaskDeleted }) {
  const handleToggle = async () => {
    try {
      const response = await toggleTaskStatus(task._id);
      onTaskUpdated(response.data);
    } catch (error) {
      console.error('Error toggling task:', error);
    }
  };

  const handleDelete = async () => {
    if (window.confirm('Are you sure you want to delete this task?')) {
      try {
        await deleteTask(task._id);
        onTaskDeleted(task._id);
      } catch (error) {
        console.error('Error deleting task:', error);
      }
    }
  };

  const formatDate = (date) => {
    if (!date) return '';
    return new Date(date).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
    });
  };

  return (
    <div
      className={`task-card priority-${task.priority} ${
        task.completed ? 'completed' : ''
      }`}
    >
      <div className="task-header">
        <div className="task-checkbox">
          <input
            type="checkbox"
            checked={task.completed}
            onChange={handleToggle}
            id={`task-${task._id}`}
          />
          <label htmlFor={`task-${task._id}`}></label>
        </div>
        <div className="task-info">
          <h3 className="task-title">{task.title}</h3>
          {task.description && <p className="task-description">{task.description}</p>}
        </div>
      </div>

      <div className="task-meta">
        <span className={`badge priority-badge priority-${task.priority}`}>
          {task.priority}
        </span>
        {task.category && (
          <span className="badge category-badge">{task.category}</span>
        )}
        {task.dueDate && (
          <span className="badge date-badge">{formatDate(task.dueDate)}</span>
        )}
      </div>

      <button onClick={handleDelete} className="btn btn-delete">
        Delete
      </button>
    </div>
  );
}
