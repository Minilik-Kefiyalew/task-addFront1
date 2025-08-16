import { useState } from 'react'
import tasksService from '../../services/tasks'

const AddTask = ({ userId, updateStats, onTaskAdded }) => {  // Added onTaskAdded prop
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    status: 'pending'
  })
  const [message, setMessage] = useState(null)
  const [isLoading, setIsLoading] = useState(false)

  const handleChange = (e) => {
    const { name, value } = e.target
    setFormData(prev => ({ ...prev, [name]: value }))
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setIsLoading(true)
    setMessage(null)

    try {
      const response = await tasksService.createTask({
        ...formData,
        userId
      })

      setMessage({
        text: 'Task added successfully!',
        type: 'success'
      })

      // Reset form
      setFormData({
        title: '',
        description: '',
        status: 'pending'
      })

      // Update stats if callback provided
      if (updateStats) {
        updateStats([response])
      }

      // Refresh task list
      if (onTaskAdded) {
        onTaskAdded()
      }

    } catch (err) {
      setMessage({
        text: err.response?.data?.message || 'Error adding task',
        type: 'error'
      })
    } finally {
      setIsLoading(false)
    }
  }

  const quickAddTask = (title, status = 'pending') => {
    setFormData(prev => ({
      ...prev,
      title,
      status
    }))
  }

  return (
    <div className="bg-white rounded-xl shadow-md p-6 h-full">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-xl font-semibold text-gray-800">Add New Task</h2>
        <div className="w-10 h-10 rounded-full bg-primary-100 flex items-center justify-center">
          <svg 
            className="w-5 h-5 text-primary-600" 
            fill="none" 
            stroke="currentColor" 
            viewBox="0 0 24 24"
          >
            <path 
              strokeLinecap="round" 
              strokeLinejoin="round" 
              strokeWidth="2" 
              d="M12 6v6m0 0v6m0-6h6m-6 0H6" 
            />
          </svg>
        </div>
      </div>

      {/* Status Message */}
      {message && (
        <div className={`mb-4 p-3 rounded-lg ${
          message.type === 'success' 
            ? 'bg-green-50 text-green-700 border border-green-200' 
            : 'bg-red-50 text-red-700 border border-red-200'
        }`}>
          <div className="flex items-center">
            {message.type === 'success' ? (
              <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            ) : (
              <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            )}
            <span>{message.text}</span>
          </div>
        </div>
      )}

      <form onSubmit={handleSubmit} className="space-y-4">
        {/* Title Field */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Task Title <span className="text-red-500">*</span>
          </label>
          <div className="relative">
            <input
              type="text"
              name="title"
              value={formData.title}
              onChange={handleChange}
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent transition-all duration-200 shadow-sm"
              placeholder="What needs to be done?"
              required
            />
          </div>
        </div>

        {/* Description Field */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Description
          </label>
          <textarea
            name="description"
            value={formData.description}
            onChange={handleChange}
            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent transition-all duration-200 shadow-sm"
            rows="3"
            placeholder="Add details about this task..."
          />
        </div>

        {/* Status Field */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Status <span className="text-red-500">*</span>
          </label>
          <div className="grid grid-cols-3 gap-2">
            <button
              type="button"
              onClick={() => setFormData(prev => ({ ...prev, status: 'pending' }))}
              className={`py-2 px-3 rounded-md text-sm font-medium transition-colors ${
                formData.status === 'pending'
                  ? 'bg-yellow-100 text-yellow-800 border border-yellow-300'
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
            >
              Pending
            </button>
            <button
              type="button"
              onClick={() => setFormData(prev => ({ ...prev, status: 'in-progress' }))}
              className={`py-2 px-3 rounded-md text-sm font-medium transition-colors ${
                formData.status === 'in-progress'
                  ? 'bg-blue-100 text-blue-800 border border-blue-300'
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
            >
              In Progress
            </button>
            <button
              type="button"
              onClick={() => setFormData(prev => ({ ...prev, status: 'completed' }))}
              className={`py-2 px-3 rounded-md text-sm font-medium transition-colors ${
                formData.status === 'completed'
                  ? 'bg-green-100 text-green-800 border border-green-300'
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
            >
              Completed
            </button>
          </div>
        </div>

        {/* Submit Button */}
        <button
          type="submit"
          disabled={isLoading}
          className="w-full bg-primary-600 hover:bg-primary-700 text-white font-medium py-2.5 px-6 rounded-lg transition-all duration-200 shadow-md hover:shadow-lg focus:outline-none focus:ring-2 focus:ring-primary-500 focus:ring-opacity-50 disabled:opacity-70 disabled:cursor-not-allowed"
        >
          {isLoading ? (
            <span className="flex items-center justify-center">
              <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
              </svg>
              Processing...
            </span>
          ) : (
            'Add Task'
          )}
        </button>
      </form>

      {/* Quick Add Section */}
      <div className="mt-8">
        <h3 className="text-sm font-medium text-gray-700 mb-3">Quick Add</h3>
        <div className="grid grid-cols-3 gap-2">
          {[
            { label: 'Meeting', status: 'pending' },
            { label: 'Review', status: 'pending' },
            { label: 'Email', status: 'pending' },
            { label: 'Bug Fix', status: 'in-progress' },
            { label: 'Design', status: 'in-progress' },
            { label: 'Research', status: 'in-progress' }
          ].map((item, index) => (
            <button
              key={index}
              type="button"
              onClick={() => quickAddTask(item.label, item.status)}
              className="text-xs bg-gray-100 hover:bg-gray-200 text-gray-800 py-2 px-2 rounded transition-colors truncate"
            >
              {item.label}
            </button>
          ))}
        </div>
      </div>
    </div>
  )
}

export default AddTask