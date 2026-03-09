import React from 'react';
import UserCard from './UserCard';
import './App.css';

const users = [
  { id: 1, name: 'Alice Smith', age: 28, avatar: 'https://i.pravatar.cc/150?img=1' },
  { id: 2, name: 'Bob Jones', age: 34, avatar: 'https://i.pravatar.cc/150?img=11' },
  { id: 3, name: 'Charlie Brown', age: 22, avatar: 'https://i.pravatar.cc/150?img=14' },
  { id: 4, name: 'Diana Prince', age: 30, avatar: 'https://i.pravatar.cc/150?img=5' },
  { id: 5, name: 'Ethan Hunt', age: 41, avatar: 'https://i.pravatar.cc/150?img=8' },
  { id: 6, name: 'Fiona Gallagher', age: 25, avatar: 'https://i.pravatar.cc/150?img=9' },
];

function App() {
  return (
    <div className="app-container">
      <div className="background-shapes">
        <div className="shape shape-1"></div>
        <div className="shape shape-2"></div>
        <div className="shape shape-3"></div>
      </div>

      <header className="app-header">
        <h1>Team Directory</h1>
        <p>A beautifully designed roster of our awesome team members.</p>
      </header>

      <main className="user-list">
        {users.map((user) => (
          <UserCard
            key={user.id}
            name={user.name}
            age={user.age}
            avatar={user.avatar}
          />
        ))}
      </main>
    </div>
  );
}

export default App;
