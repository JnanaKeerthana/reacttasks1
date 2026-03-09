import { useState } from 'react';
import ContextApp from './ContextApp';
import ReduxApp from './ReduxApp';

function App() {
  const [useRedux, setUseRedux] = useState(false);

  return (
    <div className="app-container">
      <div className="toggle-container">
        <label className="switch">
          <input
            type="checkbox"
            checked={useRedux}
            onChange={() => setUseRedux(!useRedux)}
          />
          <span className="slider round"></span>
        </label>
        <span className="toggle-label">
          {useRedux ? 'Using Redux Toolkit' : 'Using Context API + Reducer'}
        </span>
      </div>

      <div className="content">
        {useRedux ? <ReduxApp /> : <ContextApp />}
      </div>
    </div>
  );
}

export default App;
