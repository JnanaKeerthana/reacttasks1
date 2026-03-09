import React from 'react';
import './App.css';

// Component demonstrating props and JSX
const Heading = ({ text }) => {
  return <h1>{text}</h1>;
};

// Component demonstrating JSX and props
const Paragraph = ({ content }) => {
  return <p>{content}</p>;
};

// Component demonstrating event handling, props and JSX
const AlertButton = ({ buttonText, alertMessage }) => {
  const handleClick = () => {
    alert(alertMessage);
  };

  return <button onClick={handleClick} style={{ padding: '0.5rem 1rem', cursor: 'pointer' }}>
    {buttonText}
  </button>;
};

function App() {
  return (
    <div className="App" style={{ padding: '2rem', fontFamily: 'sans-serif', textAlign: 'center' }}>
      <Heading text="Welcome to React Components!" />
      <Paragraph content="This paragraph is rendered using a custom Paragraph component that accepts content as a prop." />
      <div style={{ marginTop: '2rem' }}>
        <AlertButton 
          buttonText="Click to see Alert" 
          alertMessage="Hello there! You just clicked the button!" 
        />
      </div>
    </div>
  );
}

export default App;
