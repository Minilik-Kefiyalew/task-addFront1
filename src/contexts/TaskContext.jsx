import { createContext, useContext, useState, useEffect } from 'react'
import { fetchTasks, createTask, updateTask as updateTaskApi, deleteTask as deleteTaskApi } from '../services/tasks'

const TaskContext = createContext()

export function TaskProvider({ children }) {
  const [tasks, setTasks] = useState([])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)

  const refreshTasks = async () => {
    setLoading(true)
    setError(null)
    try {
      const tasks = await fetchTasks()
      setTasks(tasks)
    } catch (err) {
      setError(err.message)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    refreshTasks()
  }, [])

  const addTask = async (taskData) => {
    try {
      const newTask = await createTask(taskData)
      setTasks([...tasks, newTask])
    } catch (err) {
      throw err
    }
  }

  const updateTask = async (taskId, taskData) => {
    try {
      const updatedTask = await updateTaskApi(taskId, taskData)
      setTasks(tasks.map(task => task.id === taskId ? updatedTask : task))
    } catch (err) {
      throw err
    }
  }

  const deleteTask = async (taskId) => {
    try {
      await deleteTaskApi(taskId)
      setTasks(tasks.filter(task => task.id !== taskId))
    } catch (err) {
      throw err
    }
  }

  const value = {
    tasks,
    addTask,
    updateTask,
    deleteTask,
    refreshTasks,
    loading,
    error
  }

  return <TaskContext.Provider value={value}>{children}</TaskContext.Provider>
}

export function useTasks() {
  return useContext(TaskContext)
}