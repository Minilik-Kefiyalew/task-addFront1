import axios from 'axios'

const API_URL = 'http://localhost:5000/api/tasks'

const fetchTasks = async () => {
  try {
    const userObj = JSON.parse(localStorage.getItem('user'));
    const token = userObj ? userObj.token : null;
    const response = await axios.get(API_URL, {
      headers: {
        Authorization: `Bearer ${token}`
      }
    });
    console.log('API Response:', response.data);
    return response.data;
  } catch (error) {
    console.error('Error fetching tasks:', error);
    throw error;
  }
}

const fetchUserTasks = async (userId) => {
  try {
    console.log('fetchUserTasks called with userId:', userId);
    if (!userId) throw new Error('User ID is required');
    const userObj = JSON.parse(localStorage.getItem('user'));
    const token = userObj ? userObj.token : null;
    const response = await axios.get(API_URL, {
      headers: {
        Authorization: `Bearer ${token}`
      }
    });
    // Filter tasks by user_id on the frontend
    const filtered = {
      ...response.data,
      tasks: (response.data.tasks || []).filter(task => String(task.user_id) === String(userId))
    };
    console.log('Filtered User Tasks API Response:', filtered);
    return filtered;
  } catch (error) {
    console.error('Error fetching user tasks:', error);
    throw error;
  }
}

const createTask = async (taskData) => {
  try {
    const userObj = JSON.parse(localStorage.getItem('user'));
    console.log('userObj from localStorage:', userObj); // Debug log
    const token = userObj ? userObj.token : null;
    console.log('Token used for createTask:', token); // Debug log
    const response = await axios.post(API_URL, taskData, {
      headers: {
        Authorization: `Bearer ${token}`
      }
    });
    return response.data;
  } catch (error) {
    console.error('Error creating task:', error);
    throw error;
  }
}

const updateTask = async (taskId, taskData) => {
  try {
    const userObj = JSON.parse(localStorage.getItem('user'));
    const token = userObj ? userObj.token : null;
    const response = await axios.put(`${API_URL}/${taskId}`, taskData, {
      headers: {
        Authorization: `Bearer ${token}`
      }
    });
    return response.data;
  } catch (error) {
    console.error('Error updating task:', error);
    throw error;
  }
}

const deleteTask = async (taskId) => {
  try {
    const userObj = JSON.parse(localStorage.getItem('user'));
    const token = userObj ? userObj.token : null;
    await axios.delete(`${API_URL}/${taskId}`, {
      headers: {
        Authorization: `Bearer ${token}`
      }
    });
  } catch (error) {
    console.error('Error deleting task:', error);
    throw error;
  }
}

export default {
  fetchTasks,
  fetchUserTasks,
  createTask,
  updateTask,
  deleteTask
}