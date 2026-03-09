import { useState, useEffect } from 'react';
import './App.css';

function App() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchUsers = async () => {
      try {
        setLoading(true);
        // Simulate a slight delay to show off the loading state
        await new Promise(resolve => setTimeout(resolve, 800));
        
        const response = await fetch('https://jsonplaceholder.typicode.com/users');
        if (!response.ok) {
          throw new Error(`HTTP error! status: ${response.status}`);
        }
        const data = await response.json();
        setUsers(data);
        setError(null);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchUsers();
  }, []);

  return (
    <div className="container">
      <header className="header">
        <h1>User Directory</h1>
        <p>Fetching data from JSONPlaceholder API</p>
      </header>

      <main className="main-content">
        {loading && (
          <div className="state-container loading-state">
            <div className="spinner"></div>
            <p>Loading users...</p>
          </div>
        )}

        {error && (
          <div className="state-container error-state">
            <div className="error-icon">⚠️</div>
            <h2>Oops! Something went wrong</h2>
            <p>{error}</p>
            <button className="retry-btn" onClick={() => window.location.reload()}>Try Again</button>
          </div>
        )}

        {!loading && !error && (
          <div className="users-grid">
            {users.map((user) => (
              <div key={user.id} className="user-card" style={{animationDelay: `${user.id * 0.1}s`}}>
                <div className="user-avatar">{user.name.charAt(0)}</div>
                <div className="user-info">
                  <h2>{user.name}</h2>
                  <p className="username">@{user.username}</p>
                  <div className="contact-info">
                    <p>📧 {user.email}</p>
                    <p>🏢 {user.company.name}</p>
                    <p>📍 {user.address.city}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </main>
    </div>
  );
}

export default App;
