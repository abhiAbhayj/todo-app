export default function TodoItem({ todo, onToggle, onDelete }) {
  return (
    <li className="flex items-center justify-between p-5 rounded-xl bg-white/10 backdrop-blur border border-white/20 hover:bg-white/20 transition">
      <div className="flex items-center gap-4">
        <input type="checkbox" checked={todo.completed} onChange={() => onToggle(todo.id)} className="w-6 h-6 text-purple-500 rounded-full" />
        <span className={`${todo.completed ? 'line-through text-white/60' : 'text-white'} text-lg`}>
          {todo.text}
        </span>
      </div>
      <button onClick={() => onDelete(todo.id)} className="text-white/70 hover:text-red-400 text-2xl">×</button>
    </li>
  )
}