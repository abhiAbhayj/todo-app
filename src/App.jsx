import { useState, useEffect } from 'react'
import { BarChart, Bar, XAxis, ResponsiveContainer } from 'recharts'
import { CheckCircleIcon, CalendarIcon, FireIcon, MoonIcon, SunIcon } from '@heroicons/react/24/outline'
import confetti from 'canvas-confetti'
import TodoItem from './components/TodoItem.jsx'

function App() {
  const [todos, setTodos] = useState([])
  const [input, setInput] = useState('')
  const [darkMode, setDarkMode] = useState(false)

  useEffect(() => {
    const storedTodos = localStorage.getItem('todos')
    const storedTheme = localStorage.getItem('darkMode')
    if (storedTodos) setTodos(JSON.parse(storedTodos))
    if (storedTheme === 'true') setDarkMode(true)
  }, [])

  useEffect(() => {
    localStorage.setItem('todos', JSON.stringify(todos))
    localStorage.setItem('darkMode', JSON.stringify(darkMode))

    if (darkMode) {
      document.documentElement.classList.add('dark')
    } else {
      document.documentElement.classList.remove('dark')
    }

    if (todos.length > 0 && todos.every(t => t.completed)) {
      confetti({ particleCount: 150, spread: 80, origin: { y: 0.5 } })
    }
  }, [todos, darkMode])

  const addTodo = (e) => {
    e.preventDefault()
    if (!input.trim()) return
    const newTodo = {
      id: Date.now(),
      text: input,
      completed: false,
      date: new Date().toISOString().split('T')[0],
    }
    setTodos([...todos, newTodo])
    setInput('')
  }

  const toggleComplete = (id) => {
    setTodos(todos.map(todo =>
      todo.id === id ? { ...todo, completed: !todo.completed } : todo
    ))
  }

  const deleteTodo = (id) => {
    setTodos(todos.filter(todo => todo.id !== id))
  }

  // Stats
  const total = todos.length
  const completed = todos.filter(t => t.completed).length
  const completionRate = total ? Math.round((completed / total) * 100) : 0

  // Fake weekly data (you can make it real later)
  const weekData = [
    { day: 'Mon', done: 3 },
    { day: 'Tue', done: 5 },
    { day: 'Wed', done: 2 },
    { day: 'Thu', done: 7 },
    { day: 'Fri', done: 4 },
    { day: 'Sat', done: 6 },
    { day: 'Sun', done: completed > 5 ? 8 : 3 },
  ]

  return (
    <div className={`min-h-screen transition-colors duration-500 ${darkMode ? 'bg-slate-950' : 'bg-gradient-to-br from-purple-600 via-pink-600 to-red-600 animate-gradient-x'}`}>
      <div className="container mx-auto p-6 max-w-6xl">
        {/* Header */}
        <div className="flex justify-between items-center mb-12">
          <h1 className="text-5xl md:text-6xl font-extrabold text-white drop-shadow-2xl">Glow Dashboard</h1>
          <button
            onClick={() => setDarkMode(!darkMode)}
            className="p-3 bg-white/20 backdrop-blur-lg rounded-full text-white hover:bg-white/30 transition"
          >
            {darkMode ? <SunIcon className="w-8 h-8" /> : <MoonIcon className="w-8 h-8" />}
          </button>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6 mb-12">
          <StatCard icon={<CalendarIcon className="w-10 h-10" />} title="Total Tasks" value={total} />
          <StatCard icon={<CheckCircleIcon className="w-10 h-10 text-green-300" />} title="Completed" value={completed} />
          <StatCard
            icon={
              <div className="relative w-20 h-20">
                <svg className="w-20 h-20 -rotate-90">
                  <circle cx="40" cy="40" r="36" stroke="rgba(255,255,255,0.2)" strokeWidth="8" fill="none" />
                  <circle cx="40" cy="40" r="36" stroke="url(#grad)" strokeWidth="8" fill="none"
                    strokeDasharray={`${completionRate * 2.26} 226`} />
                </svg>
                <div className="absolute inset-0 flex items-center justify-center text-3xl font-bold text-white">
                  {completionRate}%
                </div>
                <defs>
                  <linearGradient id="grad">
                    <stop offset="0%" stopColor="#a855f7" />
                    <stop offset="100%" stopColor="#ec4899" />
                  </linearGradient>
                </defs>
              </div>
            }
            title="Completion Rate"
            value=""
          />
          <StatCard icon={<FireIcon className="w-10 h-10 text-orange-400" />} title="Streak" value="7 🔥" />
        </div>

        {/* Weekly Chart */}
        <div className="backdrop-blur-xl bg-white/10 rounded-3xl p-8 border border-white/20 shadow-2xl mb-12">
          <h2 className="text-2xl font-bold text-white mb-6">Weekly Progress</h2>
          <ResponsiveContainer width="100%" height={200}>
            <BarChart data={weekData}>
              <XAxis dataKey="day" stroke="#ffffff80" />
              <Bar dataKey="done" fill="#a855f7" radius={[10, 10, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* Todo List */}
        <div className="backdrop-blur-xl bg-white/10 rounded-3xl p-8 border border-white/20 shadow-2xl">
          <form onSubmit={addTodo} className="flex flex-col sm:flex-row gap-4 mb-8">
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Add a new mission..."
              className="flex-1 px-6 py-4 bg-white/20 backdrop-blur border border-white/30 rounded-2xl text-white placeholder-white/60 focus:outline-none focus:ring-4 focus:ring-white/50 transition"
            />
            <button type="submit" className="px-8 py-4 bg-gradient-to-r from-purple-600 to-pink-600 text-white font-bold rounded-2xl hover:scale-105 transition shadow-lg">
              Launch
            </button>
          </form>

          <ul className="space-y-4">
            {todos.map((todo) => (
              <TodoItem key={todo.id} todo={todo} onToggle={toggleComplete} onDelete={deleteTodo} />
            ))}
          </ul>

          {todos.length === 0 && (
            <p className="text-center text-white/70 text-xl py-16">No tasks yet — start your glow-up journey! ✨</p>
          )}
        </div>
      </div>
    </div>
  )
}

// Helper component for stats cards
function StatCard({ icon, title, value }) {
  return (
    <div className="backdrop-blur-xl bg-white/10 rounded-3xl p-6 border border-white/20 shadow-xl flex flex-col items-center text-center">
      {icon}
      <p className="text-white/80 text-sm mt-3">{title}</p>
      <p className="text-4xl font-bold text-white mt-2">{value}</p>
    </div>
  )
}

export default App