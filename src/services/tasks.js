import axios from 'axios'

const API_URL = 'http://localhost:5000/api/tasks'

const fetchTasks = async () => {
  const response = await axios.get(API_URL)
  return response.data
}

const createTask = async (taskData) => {
  const response = await axios.post(API_URL, taskData)
  return response.data
}

const updateTask = async (taskId, taskData) => {
  const response = await axios.put(`${API_URL}/${taskId}`, taskData)
  return response.data
}

const deleteTask = async (taskId) => {
  await axios.delete(`${API_URL}/${taskId}`)
}

export default {
  fetchTasks,
  createTask,
  updateTask,
  deleteTask
}