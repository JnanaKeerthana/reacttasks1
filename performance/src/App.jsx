import React, { useState, useMemo, useCallback, useEffect } from 'react';
import { RefreshCw, Zap, TrendingDown, Layers } from 'lucide-react';
import { generateDataset } from './utils/dataset';
import { NaiveList } from './components/NaiveList';
import { OptimizedList } from './components/OptimizedList';
import { VirtualizedList } from './components/VirtualizedList';
import './index.css';

function App() {
  const [items, setItems] = useState([]);
  const [renderMode, setRenderMode] = useState('optimized'); // 'naive', 'optimized', 'virtualized'
  const [renderTime, setRenderTime] = useState(0);

  // Initialize dataset
  useEffect(() => {
    setItems(generateDataset(10000));
  }, []);

  // --- NAIVE EVENT HANDLER (Slow, causes child re-renders) ---
  const handleToggleFavoriteNaive = (id) => {
    const start = performance.now();
    setItems((prevItems) =>
      prevItems.map((item) =>
        item.id === id ? { ...item, isFavorite: !item.isFavorite } : item
      )
    );
    // Rough estimate capture, since actual DOM commit takes longer
    setTimeout(() => {
      setRenderTime(performance.now() - start);
    }, 0);
  };

  // --- OPTIMIZED EVENT HANDLER (Using useCallback to prevent re-creation) ---
  // If we just mapped through items without useCallback, we'd break React.memo 
  // on every render since functions are recreated.
  const handleToggleFavoriteOptimized = useCallback((id) => {
    const start = performance.now();
    setItems((prevItems) =>
      prevItems.map((item) =>
        item.id === id ? { ...item, isFavorite: !item.isFavorite } : item
      )
    );
    setTimeout(() => {
      setRenderTime(performance.now() - start);
    }, 0);
  }, []);

  // --- OPTIMIZED PROP (Using useMemo) ---
  // In a real app, you might derive lists. useMemo prevents derived values
  // from breaking React.memo.
  const activeItemsCount = useMemo(() => {
    return items.filter(item => item.status === 'active').length;
  }, [items]);

  const favoritesCount = useMemo(() => {
    return items.filter(item => item.isFavorite).length;
  }, [items]);

  // Handler for regenerating data
  const handleRegenerate = () => {
    const start = performance.now();
    setItems(generateDataset(10000));
    setTimeout(() => {
      setRenderTime(performance.now() - start);
    }, 0);
  };

  return (
    <div className="app-container">
      <header className="header">
        <h1>React Performance Optimization</h1>
        <p>10,000 Items Render Performance Test</p>
      </header>

      <div className="controls-card">
        <div className="tabs">
          <button
            className={`tab-btn ${renderMode === 'naive' ? 'active' : ''}`}
            onClick={() => setRenderMode('naive')}
          >
            <TrendingDown size={16} style={{ display: 'inline', marginRight: 8 }} />
            Naive Render
          </button>
          <button
            className={`tab-btn ${renderMode === 'optimized' ? 'active' : ''}`}
            onClick={() => setRenderMode('optimized')}
          >
            <Zap size={16} style={{ display: 'inline', marginRight: 8 }} />
            Optimized (Memo/Callback)
          </button>
          <button
            className={`tab-btn ${renderMode === 'virtualized' ? 'active' : ''}`}
            onClick={() => setRenderMode('virtualized')}
          >
            <Layers size={16} style={{ display: 'inline', marginRight: 8 }} />
            Virtualized List
          </button>
        </div>

        <button className="action-btn" onClick={handleRegenerate}>
          <RefreshCw size={18} /> Regenerate Data
        </button>
      </div>

      <div className="list-container" style={{ position: 'relative' }}>
        <div className="stats-overlay">
          <div>Render Time: ~{renderTime.toFixed(2)}ms</div>
          <div>Total Items: {items.length}</div>
          <div>Active: {activeItemsCount}</div>
          <div>Favorites: {favoritesCount}</div>
        </div>

        <div className="list-header">
          <div>Avatar</div>
          <div>User Info</div>
          <div>Status</div>
          <div style={{ textAlign: 'right' }}>Actions</div>
        </div>

        {renderMode === 'naive' && (
          <div className="scroll-area">
            <NaiveList
              items={items}
              onToggleFavorite={handleToggleFavoriteNaive}
            />
          </div>
        )}

        {renderMode === 'optimized' && (
          <div className="scroll-area">
            <OptimizedList
              items={items}
              onToggleFavorite={handleToggleFavoriteOptimized}
            />
          </div>
        )}

        {renderMode === 'virtualized' && (
          <VirtualizedList
            items={items}
            onToggleFavorite={handleToggleFavoriteOptimized}
            containerHeight={800} // This would dynamically adjust in reality
          />
        )}
      </div>
    </div>
  );
}

export default App;
