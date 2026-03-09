import { useState } from 'react';
import './App.css';

function App() {
  const [count, setCount] = useState(0);

  const handleIncrement = () => setCount((prev) => prev + 1);
  const handleDecrement = () => setCount((prev) => (prev > 0 ? prev - 1 : 0));
  const handleReset = () => setCount(0);

  return (
    <div className="counter-card">
      <h1 className="title">Counter App</h1>
      
      <div className="count-display">
        <span className="count-value">{count}</span>
      </div>

      <div className="button-group">
        <button 
          className="btn btn-decrement" 
          onClick={handleDecrement}
          disabled={count === 0}
        >
          - Decrement
        </button>
        <button className="btn btn-reset" onClick={handleReset}>
          Reset
        </button>
        <button className="btn btn-increment" onClick={handleIncrement}>
          + Increment
        </button>
      </div>
    </div>
  );
}

export default App;
