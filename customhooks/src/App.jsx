import { useToggle } from './hooks/useToggle';
import { useLocalStorage } from './hooks/useLocalStorage';
import './App.css';

function App() {
  const [isDarkMode, toggleDarkMode] = useToggle(false);
  const [name, setName] = useLocalStorage('demo-name', '');
  const [count, setCount] = useLocalStorage('demo-count', 0);

  return (
    <div className={`app-container ${isDarkMode ? 'dark-mode' : 'light-mode'}`}>
      <div className="card">
        <header className="header">
          <h1>Custom Hooks Demo</h1>
          <button
            className="toggle-theme-btn"
            onClick={toggleDarkMode}
            aria-label="Toggle Dark Mode"
          >
            {isDarkMode ? '🌙 Dark Mode' : '☀️ Light Mode'}
          </button>
        </header>

        <section className="demo-section">
          <h2>useToggle Hook</h2>
          <p>The theme toggle above uses the <code>useToggle</code> hook to manage a simple boolean state!</p>
          <div className="status-badge">
            Current Theme: <strong>{isDarkMode ? 'Dark' : 'Light'}</strong>
          </div>
        </section>

        <section className="demo-section">
          <h2>useLocalStorage Hook</h2>
          <p>These values are persisted to <code>localStorage</code>. Try refreshing the page!</p>

          <div className="input-group">
            <label htmlFor="nameInput">Your Name:</label>
            <input
              id="nameInput"
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Enter your name..."
              className="text-input"
            />
            {name && <p className="greeting">Hello, <span className="highlight-text">{name}</span>!</p>}
          </div>

          <div className="counter-group">
            <p>Persistent Counter: <span className="count-display">{count}</span></p>
            <div className="button-row">
              <button className="action-btn" onClick={() => setCount(c => c - 1)}>Decrease</button>
              <button className="action-btn" onClick={() => setCount(0)}>Reset</button>
              <button className="action-btn primary" onClick={() => setCount(c => c + 1)}>Increase</button>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}

export default App;
