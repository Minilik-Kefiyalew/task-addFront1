import { useEffect, useState } from 'react'
import AddTask from '../components/Task/AddTask'
import TaskList from '../components/Task/TaskList'
import StatsCard from '../components/Task/StatsCard'

const Dashboard = ({ user }) => {
  const [userId, setUserId] = useState(null)
  const [stats, setStats] = useState({
    total: 0,
    completed: 0,
    inProgress: 0,
    pending: 0
  })
  const [refreshTrigger, setRefreshTrigger] = useState(0) // Added refresh trigger state

  useEffect(() => {
    if (user) {
      setUserId(user.id)
    }
  }, [user])

  const updateStats = (tasks) => {
    const newStats = {
      total: tasks.length,
      completed: tasks.filter(t => t.status === 'completed').length,
      inProgress: tasks.filter(t => t.status === 'in-progress').length,
      pending: tasks.filter(t => t.status === 'pending').length
    }
    setStats(newStats)
  }

  // Function to trigger refresh of TaskList
  const handleTaskAdded = () => {
    setRefreshTrigger(prev => prev + 1) // Increment to trigger refresh
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900">Task Dashboard</h1>
          <p className="mt-2 text-gray-600">Manage your tasks efficiently</p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <StatsCard 
            title="Total Tasks" 
            value={stats.total} 
            icon={
              <svg className="w-6 h-6 text-primary-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
              </svg>
            }
          />
          <StatsCard 
            title="Completed" 
            value={stats.completed} 
            icon={
              <svg className="w-6 h-6 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7" />
              </svg>
            }
          />
          <StatsCard 
            title="In Progress" 
            value={stats.inProgress} 
            icon={
              <svg className="w-6 h-6 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 10V3L4 14h7v7l9-11h-7z" />
              </svg>
            }
          />
          <StatsCard 
            title="Pending" 
            value={stats.pending} 
            icon={
              <svg className="w-6 h-6 text-yellow-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            }
          />
        </div>
        
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-1">
            <AddTask 
              userId={userId} 
              updateStats={updateStats} 
              onTaskAdded={handleTaskAdded}  // Pass the refresh handler
            />
          </div>
          <div className="lg:col-span-2">
            <TaskList 
              userId={userId} 
              updateStats={updateStats} 
              refreshTrigger={refreshTrigger}  // Pass the refresh trigger
            />
          </div>
        </div>
      </div>
    </div>
  )
}

export default Dashboard