import React from 'react';
import ThemeToggle from './components/ThemeToggle';
import { useTheme } from './context/ThemeContext';
import './App.css';

function App() {
  const { theme } = useTheme();

  return (
    <div className="app-container">
      <ThemeToggle />

      <main>
        <h1>React Theme Switcher</h1>
        <p>Current Theme: <strong>{theme}</strong></p>

        <div className="card">
          <h2>Global State with Context API</h2>
          <p>
            The theme state (`light` or `dark`) is managed by a `ThemeProvider` at the top level of the component tree.
          </p>
          <p>
            Any component, like the toggle button in the corner, can consume the context using the custom `useTheme()` hook to read or update the current theme.
          </p>
        </div>

        <div className="card">
          <h2>Why Context API?</h2>
          <p>
            Avoids "prop drilling" where you have to pass down `theme` and `toggleTheme` through multiple layers of intermediate components.
          </p>
        </div>
      </main>
    </div>
  );
}

export default App;
