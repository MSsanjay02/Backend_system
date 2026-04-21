import React, { useEffect, useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { taskAPI } from '../api/endpoints';
import TaskList from '../components/TaskList';
import TaskForm from '../components/TaskForm';
import '../styles/dashboard.css';

const Dashboard = () => {
  const { user, logout } = useAuth();
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [showForm, setShowForm] = useState(false);
  const [editingTask, setEditingTask] = useState(null);

  useEffect(() => {
    loadTasks();
  }, []);

  const loadTasks = async () => {
    try {
      setLoading(true);
      setError('');
      const response = await taskAPI.getAll();
      setTasks(response.data.data || []);
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to load tasks');
    } finally {
      setLoading(false);
    }
  };

  const handleTaskCreate = async (taskData) => {
    try {
      setError('');
      const response = await taskAPI.create(taskData);
      setTasks([response.data.data, ...tasks]);
      setShowForm(false);
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to create task');
    }
  };

  const handleTaskUpdate = async (taskId, taskData) => {
    try {
      setError('');
      const response = await taskAPI.update(taskId, taskData);
      setTasks(tasks.map((t) => (t._id === taskId ? response.data.data : t)));
      setEditingTask(null);
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to update task');
    }
  };

  const handleTaskDelete = async (taskId) => {
    if (window.confirm('Are you sure you want to delete this task?')) {
      try {
        setError('');
        await taskAPI.delete(taskId);
        setTasks(tasks.filter((t) => t._id !== taskId));
      } catch (err) {
        setError(err.response?.data?.message || 'Failed to delete task');
      }
    }
  };

  return (
    <div className="dashboard">
      <header className="dashboard-header">
        <div className="header-content">
          <h1>Task Management Dashboard</h1>
          <div className="user-info">
            <span>Welcome, {user?.name}! ({user?.role})</span>
            <button onClick={logout} className="logout-btn">
              Logout
            </button>
          </div>
        </div>
      </header>

      <main className="dashboard-content">
        {error && <div className="error-message">{error}</div>}

        <div className="dashboard-actions">
          <button
            onClick={() => {
              setShowForm(!showForm);
              setEditingTask(null);
            }}
            className="btn-primary"
          >
            {showForm ? 'Cancel' : 'Create New Task'}
          </button>
        </div>

        {showForm && (
          <TaskForm
            onSubmit={handleTaskCreate}
            onCancel={() => {
              setShowForm(false);
              setEditingTask(null);
            }}
            editing={false}
          />
        )}

        {editingTask && (
          <TaskForm
            task={editingTask}
            onSubmit={(data) => handleTaskUpdate(editingTask._id, data)}
            onCancel={() => setEditingTask(null)}
            editing={true}
          />
        )}

        {loading ? (
          <div className="loading">Loading tasks...</div>
        ) : tasks.length === 0 ? (
          <div className="empty-state">
            <p>No tasks yet. Create one to get started!</p>
          </div>
        ) : (
          <TaskList
            tasks={tasks}
            onDelete={handleTaskDelete}
            onEdit={setEditingTask}
          />
        )}
      </main>
    </div>
  );
};

export default Dashboard;
