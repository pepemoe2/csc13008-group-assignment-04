import { useState } from 'react';

function TodoForm({ onAdd }) {
  const [inputValue, setInputValue] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    const text = inputValue.trim();
    
    if (!text) {
      alert('Vui lòng nhập công việc!');
      return;
    }
    
    onAdd(text);
    setInputValue('');
  };

  return (
    <form onSubmit={handleSubmit} className="flex flex-col md:flex-row gap-3 mb-4">
      <input 
        type="text" 
        value={inputValue}
        onChange={(e) => setInputValue(e.target.value)}
        placeholder="Nhập công việc cần làm..." 
        className="flex-1 px-5 py-3 border-2 border-gray-300 rounded-xl text-base focus:outline-none focus:border-indigo-500 focus:ring-4 focus:ring-indigo-100"
      />
      <button 
        type="submit"
        className="px-6 py-3 bg-indigo-600 text-white font-semibold rounded-xl hover:bg-indigo-700 hover:shadow-lg hover:-translate-y-0.5 active:translate-y-0 transition-all duration-300 whitespace-nowrap"
      >
        Thêm 
      </button>
    </form>
  );
}

export default TodoForm;
