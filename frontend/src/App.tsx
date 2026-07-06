import React from 'react'
import './App.css'

interface DashboardStats {
  activeDevices: number
  blockedToday: number
  totalScreenTime: number
}

const App: React.FC = () => {
  const [stats] = React.useState<DashboardStats>({
    activeDevices: 0,
    blockedToday: 0,
    totalScreenTime: 0
  })

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
      {/* Navigation */}
      <nav className="bg-white shadow">
        <div className="max-w-7xl mx-auto px-4 py-4">
          <div className="flex justify-between items-center">
            <h1 className="text-2xl font-bold text-indigo-600">🛡️ Limi</h1>
            <div className="flex gap-4">
              <button className="px-4 py-2 text-gray-600 hover:text-gray-900">Dashboard</button>
              <button className="px-4 py-2 text-gray-600 hover:text-gray-900">Children</button>
              <button className="px-4 py-2 text-gray-600 hover:text-gray-900">Devices</button>
              <button className="px-4 py-2 bg-red-500 text-white rounded hover:bg-red-600">Logout</button>
            </div>
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 py-8">
        {/* Stats Grid */}
        <div className="grid grid-cols-3 gap-4 mb-8">
          <div className="bg-white rounded-lg shadow p-6">
            <div className="text-gray-500 text-sm">Active Devices</div>
            <div className="text-3xl font-bold text-indigo-600">{stats.activeDevices}</div>
          </div>
          <div className="bg-white rounded-lg shadow p-6">
            <div className="text-gray-500 text-sm">Blocked Today</div>
            <div className="text-3xl font-bold text-orange-600">{stats.blockedToday}</div>
          </div>
          <div className="bg-white rounded-lg shadow p-6">
            <div className="text-gray-500 text-sm">Total Screen Time</div>
            <div className="text-3xl font-bold text-blue-600">{stats.totalScreenTime}h</div>
          </div>
        </div>

        {/* Welcome Section */}
        <div className="bg-white rounded-lg shadow p-8 text-center">
          <h2 className="text-3xl font-bold text-gray-800 mb-4">Welcome to Limi</h2>
          <p className="text-gray-600 mb-6">Your digital wellness hub for managing your children's screen time</p>
          <div className="flex gap-4 justify-center">
            <button className="px-6 py-3 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 font-semibold">
              + Add Child
            </button>
            <button className="px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 font-semibold">
              + Add Device
            </button>
          </div>
        </div>

        {/* Features Grid */}
        <div className="grid grid-cols-2 gap-6 mt-8">
          <div className="bg-white rounded-lg shadow p-6">
            <h3 className="text-lg font-bold text-gray-800 mb-2">🌐 Website Blocking</h3>
            <p className="text-gray-600">Block specific websites or categories during school hours or anytime</p>
          </div>
          <div className="bg-white rounded-lg shadow p-6">
            <h3 className="text-lg font-bold text-gray-800 mb-2">📱 App Blocking</h3>
            <p className="text-gray-600">Prevent access to apps that distract from homework</p>
          </div>
          <div className="bg-white rounded-lg shadow p-6">
            <h3 className="text-lg font-bold text-gray-800 mb-2">⏰ Time Controls</h3>
            <p className="text-gray-600">Set daily limits or specific time windows for device usage</p>
          </div>
          <div className="bg-white rounded-lg shadow p-6">
            <h3 className="text-lg font-bold text-gray-800 mb-2">📊 Activity Monitoring</h3>
            <p className="text-gray-600">Real-time tracking of app usage and website visits</p>
          </div>
        </div>
      </main>
    </div>
  )
}

export default App
