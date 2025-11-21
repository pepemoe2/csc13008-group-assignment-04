import { useState, useEffect } from 'react';
import TodoForm from '../components/TodoForm';
import TodoItem from '../components/TodoItem';

function TodoPage() {
  // Hook
  const [todos, setTodos] = useState([]);

  // Load todos from localStorage
  useEffect(() => {
    const saved = localStorage.getItem('todos');
    if (saved) {
      setTodos(JSON.parse(saved));
    }
  }, []);

  // Save todos to localStorage whenever todos change
  useEffect(() => {
    localStorage.setItem('todos', JSON.stringify(todos));
  }, [todos]);

  // Add new todo
  const addTodo = (text) => {
    setTodos([...todos, {
      text,
      completed: false,
      id: Date.now()
    }]);
  };

  // Delete todo
  const deleteTodo = (index) => {
    if (confirm('Bạn có chắc muốn xóa công việc này?')) {
      setTodos(todos.filter((_, i) => i !== index));
    }
  };

  // Toggle todo completed state
  const toggleTodo = (index) => {
    setTodos(todos.map((todo, i) => 
      i === index ? { ...todo, completed: !todo.completed } : todo
    ));
  };

  // Edit todo
  const editTodo = (index) => {
    const newText = prompt('Nhập nội dung mới:', todos[index].text);
    
    if (newText === null) return;
    
    if (!newText.trim()) {
      alert('Nội dung không được để trống!');
      return;
    }
    
    setTodos(todos.map((todo, i) => 
      i === index ? { ...todo, text: newText.trim() } : todo
    ));
  };

  // Clear completed todos
  const clearCompleted = () => {
    const completedCount = todos.filter(t => t.completed).length;
    
    if (completedCount === 0) {
      alert('Không có công việc nào đã hoàn thành!');
      return;
    }
    
    if (confirm(`Xóa ${completedCount} công việc đã hoàn thành?`)) {
      setTodos(todos.filter(t => !t.completed));
    }
  };

  // Clear all todos
  const clearAll = () => {
    if (todos.length === 0) {
      alert('Danh sách đã trống!');
      return;
    }
    
    if (confirm('Xóa tất cả công việc? Hành động này không thể hoàn tác!')) {
      setTodos([]);
    }
  };

  return (
    <div className="container mx-auto max-w-3xl">
      <div className="bg-white/20 rounded-2xl shadow-2xl p-8 m-8">
        <TodoForm onAdd={addTodo} />
        
        {/* Task List */}
        <div className="max-h-96 overflow-y-auto mb-5 space-y-3">
          {todos.length === 0 ? (
            <div className="text-center py-10">
              <div className="text-6xl mb-4 opacity-50">📋</div>
              <p className="text-xl font-semibold mb-2 text-white">Chưa có công việc nào</p>
              <span className="text-sm text-white/80">Thêm công việc đầu tiên của bạn!</span>
            </div>
          ) : (
            todos.map((todo, index) => (
              <TodoItem 
                key={todo.id}
                todo={todo}
                index={index}
                onToggle={toggleTodo}
                onEdit={editTodo}
                onDelete={deleteTodo}
              />
            ))
          )}
        </div>
        
        {/* Actions */}
        <div className="flex flex-col sm:flex-row gap-3 pt-5 border-t-2 border-gray-200">
          <button 
            onClick={clearCompleted}
            className="flex-1 px-6 py-3 bg-gray-600 text-white font-semibold rounded-xl hover:bg-gray-700 hover:shadow-lg hover:-translate-y-0.5 active:translate-y-0 flex items-center justify-center gap-2"
          >
            🗑️ Xóa đã hoàn thành
          </button>
          <button 
            onClick={clearAll}
            className="flex-1 px-6 py-3 bg-red-600 text-white font-semibold rounded-xl hover:bg-red-700 hover:shadow-lg hover:-translate-y-0.5 active:translate-y-0 transition-all duration-300 flex items-center justify-center gap-2"
          >
            ❌ Xóa tất cả
          </button>
        </div>
      </div>
    </div>
  );
}

export default TodoPage;
