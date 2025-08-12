import { useState, useEffect } from 'react'
import axios from 'axios'

const TaskList = ({ userId }) => {
  const [tasks, setTasks] = useState([])
  const [loading, setLoading] = useState(true)
  const [message, setMessage] = useState('')
  const [editingId, setEditingId] = useState(null)
  const [editForm, setEditForm] = useState({
    title: '',
    description: '',
    status: ''
  })

  useEffect(() => {
    fetchTasks()
  }, [userId])

  const fetchTasks = async () => {
    try {
      const response = await axios.get(`/api/tasks/user/${userId}`)
      setTasks(response.data)
      setLoading(false)
    } catch (err) {
      setMessage('Failed to fetch tasks')
      setLoading(false)
    }
  }

  const handleDelete = async (id) => {
    try {
      await axios.delete(`/api/tasks/${id}`)
      setMessage('Task deleted successfully!')
      fetchTasks()
      setTimeout(() => setMessage(''), 3000)
    } catch (err) {
      setMessage('Failed to delete task')
    }
  }

  const handleEdit = (task) => {
    setEditingId(task._id)
    setEditForm({
      title: task.title,
      description: task.description,
      status: task.status
    })
  }

  const handleEditChange = (e) => {
    setEditForm({
      ...editForm,
      [e.target.name]: e.target.value
    })
  }

  const handleUpdate = async (id) => {
    try {
      await axios.put(`/api/tasks/${id}`, editForm)
      setMessage('Task updated successfully!')
      setEditingId(null)
      fetchTasks()
      setTimeout(() => setMessage(''), 3000)
    } catch (err) {
      setMessage('Failed to update task')
    }
  }

  const handleCancel = () => {
    setEditingId(null)
  }

  return (
    <div>
      <h2 className="text-xl font-semibold mb-4">Your Tasks</h2>
      {message && (
        <div className={`mb-4 p-3 rounded ${message.includes('success') ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'}`}>
          {message}
        </div>
      )}
      {loading ? (
        <p>Loading tasks...</p>
      ) : tasks.length === 0 ? (
        <p>No tasks found. Add a new task to get started!</p>
      ) : (
        <div className="space-y-4">
          {tasks.map((task) => (
            <div key={task._id} className="border border-gray-200 rounded-lg p-4">
              {editingId === task._id ? (
                <div className="space-y-3">
                  <input
                    type="text"
                    name="title"
                    value={editForm.title}
                    onChange={handleEditChange}
                    className="input-field"
                  />
                  <textarea
                    name="description"
                    value={editForm.description}
                    onChange={handleEditChange}
                    className="input-field"
                    rows="2"
                  />
                  <select
                    name="status"
                    value={editForm.status}
                    onChange={handleEditChange}
                    className="input-field"
                  >
                    <option value="pending">Pending</option>
                    <option value="in-progress">In Progress</option>
                    <option value="completed">Completed</option>
                  </select>
                  <div className="flex space-x-2">
                    <button
                      onClick={() => handleUpdate(task._id)}
                      className="btn-primary px-3 py-1"
                    >
                      Save
                    </button>
                    <button
                      onClick={handleCancel}
                      className="btn-secondary px-3 py-1"
                    >
                      Cancel
                    </button>
                  </div>
                </div>
              ) : (
                <div>
                  <h3 className="font-medium text-lg">{task.title}</h3>
                  <p className="text-gray-600 mb-2">{task.description}</p>
                  <div className="flex justify-between items-center">
                    <span className={`px-2 py-1 text-xs rounded-full ${
                      task.status === 'completed' 
                        ? 'bg-green-100 text-green-800' 
                        : task.status === 'in-progress' 
                          ? 'bg-blue-100 text-blue-800' 
                          : 'bg-yellow-100 text-yellow-800'
                    }`}>
                      {task.status}
                    </span>
                    <div className="space-x-2">
                      <button
                        onClick={() => handleEdit(task)}
                        className="text-primary-500 hover:text-primary-700"
                      >
                        Edit
                      </button>
                      <button
                        onClick={() => handleDelete(task._id)}
                        className="text-red-500 hover:text-red-700"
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
  )
}

export default TaskList