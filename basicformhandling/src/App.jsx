import { useState } from 'react'
import './index.css'

function App() {
  // Form state for controlled inputs
  const [formData, setFormData] = useState({
    name: '',
    email: ''
  });

  // State to hold the submitted data to display
  const [submittedData, setSubmittedData] = useState(null);

  // Handle input changes
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prevData => ({
      ...prevData,
      [name]: value
    }));
  };

  // Handle form submission
  const handleSubmit = (e) => {
    e.preventDefault();
    // In a real app, you might validate here
    if (formData.name && formData.email) {
      setSubmittedData({ ...formData });
      // Optionally clear the form after submission
      // setFormData({ name: '', email: '' });
    }
  };

  return (
    <div className="app-container">
      <div className="card">
        <h2 className="card-title">Join the List</h2>
        
        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label htmlFor="name" className="form-label">Full Name</label>
            <input
              type="text"
              id="name"
              name="name"
              className="form-input"
              value={formData.name}
              onChange={handleChange}
              placeholder="e.g. Jane Doe"
              required
            />
          </div>
          
          <div className="form-group">
            <label htmlFor="email" className="form-label">Email Address</label>
            <input
              type="email"
              id="email"
              name="email"
              className="form-input"
              value={formData.email}
              onChange={handleChange}
              placeholder="jane@example.com"
              required
            />
          </div>
          
          <button type="submit" className="btn-primary">
            Submit
          </button>
        </form>

        {/* Conditionally render the submitted data */}
        {submittedData && (
          <div className="result-card">
            <div className="result-header">Submitted Data</div>
            <div className="result-item">
              <span className="result-label">Name</span>
              <span className="result-value">{submittedData.name}</span>
            </div>
            <div className="result-item">
              <span className="result-label">Email</span>
              <span className="result-value">{submittedData.email}</span>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}

export default App
