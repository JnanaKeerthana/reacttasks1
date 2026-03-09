import { useState } from 'react';
import Modal from './components/Modal';
import DeleteConfirmationModal from './components/DeleteConfirmationModal';
import './App.css';

function App() {
  const [isGenericModalOpen, setIsGenericModalOpen] = useState(false);
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
  const [items, setItems] = useState([
    { id: 1, name: 'Project Roadmap.pdf' },
    { id: 2, name: 'User Requirements V2.docx' },
    { id: 3, name: 'Design Assets.zip' },
  ]);
  const [itemToDelete, setItemToDelete] = useState(null);

  const handleDeleteClick = (item) => {
    setItemToDelete(item);
    setIsDeleteModalOpen(true);
  };

  const handleConfirmDelete = () => {
    if (itemToDelete) {
      setItems(items.filter((i) => i.id !== itemToDelete.id));
      setItemToDelete(null);
    }
  };

  return (
    <div className="app-container">
      <header className="app-header">
        <h1>Reusable Modal Components</h1>
        <p>Demonstrating React Portals and Component Composition</p>
      </header>

      <main className="app-main">
        <section className="demo-section">
          <h2>1. Generic Modal Example</h2>
          <p>A standard modal for displaying any content.</p>
          <button
            className="action-btn primary-btn"
            onClick={() => setIsGenericModalOpen(true)}
          >
            Open Generic Modal
          </button>
        </section>

        <section className="demo-section">
          <h2>2. Composition Example</h2>
          <p>A Delete Confirmation modal that wraps the generic Modal.</p>

          <div className="item-list">
            <h3>Files</h3>
            {items.length === 0 ? (
              <p className="empty-state">No files remaining.</p>
            ) : (
              <ul>
                {items.map(item => (
                  <li key={item.id} className="item-row">
                    <span>{item.name}</span>
                    <button
                      className="delete-icon-btn"
                      onClick={() => handleDeleteClick(item)}
                      aria-label="Delete item"
                    >
                      <svg fill="none" viewBox="0 0 24 24" stroke="currentColor" width="20" height="20">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                      </svg>
                    </button>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </section>
      </main>

      {/* Generic Modal */}
      <Modal
        isOpen={isGenericModalOpen}
        onClose={() => setIsGenericModalOpen(false)}
        title="Settings & Preferences"
      >
        <div className="settings-content">
          <p>Update your application preferences below.</p>
          <div className="setting-group">
            <label>
              <input type="checkbox" defaultChecked /> Enable Notifications
            </label>
          </div>
          <div className="setting-group">
            <label>
              <input type="checkbox" /> Dark Mode
            </label>
          </div>
          <button
            className="action-btn primary-btn mt-4"
            onClick={() => setIsGenericModalOpen(false)}
          >
            Save Changes
          </button>
        </div>
      </Modal>

      {/* Delete Confirmation Modal */}
      <DeleteConfirmationModal
        isOpen={isDeleteModalOpen}
        onClose={() => {
          setIsDeleteModalOpen(false);
          // Small delay before clearing item so animation looks good
          setTimeout(() => setItemToDelete(null), 300);
        }}
        onConfirm={handleConfirmDelete}
        itemName={itemToDelete?.name}
      />
    </div>
  );
}

export default App;
