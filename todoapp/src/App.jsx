import { useState } from 'react';
import './App.css'; // Intentionally empty, we use index.css

function App() {
  const [todos, setTodos] = useState([]);
  const [inputValue, setInputValue] = useState('');
  const [filter, setFilter] = useState('All'); // 'All', 'Active', 'Completed'

  const handleAddTodo = (e) => {
    e.preventDefault();
    if (!inputValue.trim()) return;
    const newTodo = {
      id: Date.now(),
      text: inputValue.trim(),
      completed: false
    };
    setTodos([...todos, newTodo]);
    setInputValue('');
  };

  const toggleComplete = (id) => {
    setTodos(todos.map(todo => 
      todo.id === id ? { ...todo, completed: !todo.completed } : todo
    ));
  };

  const deleteTodo = (id) => {
    setTodos(todos.filter(todo => todo.id !== id));
  };

  const filteredTodos = todos.filter(todo => {
    if (filter === 'Active') return !todo.completed;
    if (filter === 'Completed') return todo.completed;
    return true; // 'All'
  });

  return (
    <div className="app-container">
      <div className="todo-wrapper">
        <header>
          <h1>Tasks</h1>
          <p>Get things done, one step at a time.</p>
        </header>

        <form onSubmit={handleAddTodo} className="todo-form">
          <input 
            type="text" 
            placeholder="Add a new task..." 
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
          />
          <button type="submit" className="add-btn">Add</button>
        </form>

        <div className="filters">
          {['All', 'Active', 'Completed'].map(f => (
            <button 
              key={f} 
              className={`filter-btn ${filter === f ? 'active' : ''}`}
              onClick={() => setFilter(f)}
            >
              {f}
            </button>
          ))}
        </div>

        <ul className="todo-list">
          {filteredTodos.length === 0 ? (
            <li className="empty-state">
              {filter === 'All' ? 'No tasks yet. Add one above!' : `No ${filter.toLowerCase()} tasks found.`}
            </li>
          ) : (
            filteredTodos.map(todo => (
              <li key={todo.id} className={`todo-item ${todo.completed ? 'completed' : ''}`}>
                <label className="checkbox-container">
                  <input 
                    type="checkbox" 
                    checked={todo.completed} 
                    onChange={() => toggleComplete(todo.id)}
                  />
                  <span className="checkmark"></span>
                </label>
                <span className="todo-text">{todo.text}</span>
                <button className="delete-btn" onClick={() => deleteTodo(todo.id)} aria-label="Delete todo">
                   <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M3 6h18"></path><path d="M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6"></path><path d="M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2"></path></svg>
                </button>
              </li>
            ))
          )}
        </ul>
        
        {todos.length > 0 && (
          <div className="todo-stats">
            <p>{todos.filter(t => !t.completed).length} items left</p>
          </div>
        )}
      </div>
    </div>
  );
}

export default App;
