import { useState, useEffect } from 'react';
import tasksService from '../../services/tasks';

const TaskList = ({ userId, updateStats, refreshTrigger }) => {  // Added refreshTrigger prop
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [message, setMessage] = useState({ text: '', type: '' });
  const [editingId, setEditingId] = useState(null);
  const [editForm, setEditForm] = useState({
    title: '',
    description: '',
    status: 'pending'
  });

  useEffect(() => {
    if (userId) {
      fetchTasks();
    } else {
      setLoading(false);
      setTasks([]);
    }
  }, [userId, refreshTrigger]);  // Added refreshTrigger to dependencies

  const fetchTasks = async () => {
    try {
      setLoading(true);
      const userTasks = await tasksService.fetchUserTasks(userId);
      console.log('User Tasks API Response:', userTasks);
      setTasks(userTasks.tasks || []);
      if (updateStats) updateStats(userTasks.tasks || []);
    } catch (error) {
      showMessage('Failed to fetch tasks', 'error');
      console.error('Failed to fetch tasks:', error);
    } finally {
      setLoading(false);
    }
  };

  const showMessage = (text, type) => {
    setMessage({ text, type });
    setTimeout(() => setMessage({ text: '', type: '' }), 3000);
  };

  const handleDelete = async (id) => {
    try {
      await tasksService.deleteTask(id);
      showMessage('Task deleted successfully!', 'success');
      fetchTasks();  // Refresh after deletion
    } catch (error) {
      showMessage('Failed to delete task', 'error');
    }
  };

  const handleEdit = (task) => {
    setEditingId(task._id);
    setEditForm({
      title: task.title,
      description: task.description || '',
      status: task.status
    });
  };

  const handleEditChange = (e) => {
    const { name, value } = e.target;
    setEditForm(prev => ({ ...prev, [name]: value }));
  };

  const handleUpdate = async (id) => {
    try {
      await tasksService.updateTask(id, editForm);
      showMessage('Task updated successfully!', 'success');
      setEditingId(null);
      fetchTasks();  // Refresh after update
    } catch (error) {
      showMessage('Failed to update task', 'error');
    }
  };

  const handleCancel = () => {
    setEditingId(null);
  };

  return (
    <div className="task-list-container">
      <h2 className="text-xl font-semibold mb-4">Your Tasks</h2>
      
      {message.text && (
        <div className={`mb-4 p-3 rounded ${message.type === 'success' ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'}`}>
          {message.text}
        </div>
      )}

      {loading ? (
        <div className="flex justify-center items-center py-8">
          <div className="animate-spin rounded-full h-8 w-8 border-t-2 border-b-2 border-primary-500"></div>
        </div>
      ) : tasks.length === 0 ? (
        <p className="text-gray-500 text-center py-4">No tasks found. Add a new task to get started!</p>
      ) : (
        <div className="space-y-4">
          {tasks.map((task) => (
            <div key={task._id} className="border border-gray-200 rounded-lg p-4 hover:shadow-md transition-shadow">
              {editingId === task._id ? (
                <div className="space-y-3">
                  <input
                    type="text"
                    name="title"
                    value={editForm.title}
                    onChange={handleEditChange}
                    className="w-full px-3 py-2 border rounded focus:outline-none focus:ring-2 focus:ring-primary-500"
                    placeholder="Task title"
                    required
                  />
                  <textarea
                    name="description"
                    value={editForm.description}
                    onChange={handleEditChange}
                    className="w-full px-3 py-2 border rounded focus:outline-none focus:ring-2 focus:ring-primary-500"
                    rows="3"
                    placeholder="Task description"
                  />
                  <select
                    name="status"
                    value={editForm.status}
                    onChange={handleEditChange}
                    className="w-full px-3 py-2 border rounded focus:outline-none focus:ring-2 focus:ring-primary-500"
                  >
                    <option value="pending">Pending</option>
                    <option value="in-progress">In Progress</option>
                    <option value="completed">Completed</option>
                  </select>
                  <div className="flex space-x-2 pt-2">
                    <button
                      onClick={() => handleUpdate(task._id)}
                      className="px-4 py-2 bg-primary-600 text-white rounded hover:bg-primary-700 transition-colors"
                    >
                      Save
                    </button>
                    <button
                      onClick={handleCancel}
                      className="px-4 py-2 bg-gray-200 text-gray-700 rounded hover:bg-gray-300 transition-colors"
                    >
                      Cancel
                    </button>
                  </div>
                </div>
              ) : (
                <div>
                  <h3 className="font-medium text-lg mb-1">{task.title}</h3>
                  {task.description && <p className="text-gray-600 mb-3">{task.description}</p>}
                  <div className="flex justify-between items-center">
                    <span className={`px-3 py-1 text-xs font-medium rounded-full ${
                      task.status === 'completed' 
                        ? 'bg-green-100 text-green-800' 
                        : task.status === 'in-progress' 
                          ? 'bg-blue-100 text-blue-800' 
                          : 'bg-yellow-100 text-yellow-800'
                    }`}>
                      {task.status.replace('-', ' ')}
                    </span>
                    <div className="space-x-3">
                      <button
                        onClick={() => handleEdit(task)}
                        className="text-primary-600 hover:text-primary-800 transition-colors"
                      >
                        Edit
                      </button>
                      <button
                        onClick={() => handleDelete(task._id)}
                        className="text-red-600 hover:text-red-800 transition-colors"
                      >
                        Delete
                      </button>
                    </div>
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default TaskList;