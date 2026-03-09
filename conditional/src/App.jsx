import { useState } from 'react'
import './App.css'

function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(false)

  return (
    <div className="container">
      <div className="card">
        <h1>Auth System</h1>
        
        {/* Using && rendering for Welcome message */}
        {isLoggedIn && <h2 className="welcome-message">Welcome back, User! 👋</h2>}
        
        {/* Using && rendering for Guest message */}
        {!isLoggedIn && <p className="guest-message">Please log in to continue.</p>}
        
        {/* Using ternary operator for the button */}
        <button 
          className={isLoggedIn ? 'btn-logout' : 'btn-login'} 
          onClick={() => setIsLoggedIn(!isLoggedIn)}
        >
          {isLoggedIn ? 'Logout' : 'Login'}
        </button>
      </div>
    </div>
  )
}

export default App
