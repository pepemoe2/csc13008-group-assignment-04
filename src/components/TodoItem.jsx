function TodoItem({ todo, index, onToggle, onEdit, onDelete }) {
  return (
    <div className={`flex items-center gap-3 p-4 bg-white/30 backdrop-blur-sm rounded-xl hover:translate-x-1 transition-all ${
      todo.completed ? 'opacity-60' : ''
    }`}>
      <input 
        type="checkbox" 
        checked={todo.completed}
        onChange={() => onToggle(index)}
        className="w-6 h-6 cursor-pointer accent-green-600"
      />
      <span className={`flex-1 text-base text-white break-words ${
        todo.completed ? 'line-through text-white/60' : ''
      }`}>
        {todo.text}
      </span>
      <button 
        onClick={() => onEdit(index)}
        className="w-9 h-9 bg-yellow-500 text-white rounded-lg flex items-center justify-center text-lg"
        title="Chỉnh sửa"
      >
        ✏️
      </button>
      <button 
        onClick={() => onDelete(index)}
        className="w-9 h-9 bg-red-500 text-white rounded-lg flex items-center justify-center text-lg"
        title="Xóa"
      >
        🗑️
      </button>
    </div>
  );
}

export default TodoItem;
