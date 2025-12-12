import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { connectSocket } from '../services/api';
import TaskForm from './TaskForm';
import TaskList from './TaskList';

export default function Dashboard() {
  const navigate = useNavigate();
  const [user, setUser] = useState(null);
  const [newTask, setNewTask] = useState(null);

  useEffect(() => {
    const token = localStorage.getItem('token');
    const userData = localStorage.getItem('user');

    if (!token || !userData) {
      navigate('/login');
      return;
    }

    const user = JSON.parse(userData);
    setUser(user);
    connectSocket(user.id);
  }, [navigate]);

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    navigate('/login');
  };

  const handleTaskCreated = (task) => {
    setNewTask(task);
  };

  if (!user) return <div>Loading...</div>;

  return (
    <div className="dashboard">
      <header className="dashboard-header">
        <div className="header-content">
          <h1>📋 Task Manager</h1>
          <div className="user-info">
            <span>Welcome, {user.username}</span>
            <button onClick={handleLogout} className="btn btn-logout">
              Logout
            </button>
          </div>
        </div>
      </header>

      <div className="dashboard-container">
        <aside className="sidebar">
          <h2>Add New Task</h2>
          <TaskForm onTaskCreated={handleTaskCreated} />
        </aside>

        <main className="main-content">
          <TaskList key={newTask?._id} />
        </main>
      </div>
    </div>
  );
}
