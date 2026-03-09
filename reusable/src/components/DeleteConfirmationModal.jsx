import React, { useState } from 'react';
import Modal from './Modal';
import './DeleteConfirmationModal.css';

const DeleteConfirmationModal = ({ isOpen, onClose, onConfirm, itemName }) => {
    const [isDeleting, setIsDeleting] = useState(false);

    const handleConfirm = async () => {
        setIsDeleting(true);
        // Simulate async delete operation for better UX demonstration
        setTimeout(() => {
            onConfirm();
            setIsDeleting(false);
            onClose();
        }, 800);
    };

    return (
        <Modal isOpen={isOpen} onClose={onClose} title="Confirm Deletion">
            <div className="delete-modal-content">
                <div className="warning-icon-container">
                    <svg className="warning-icon" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
                    </svg>
                </div>
                <p className="delete-message">
                    Are you sure you want to delete <strong>{itemName || 'this item'}</strong>? This action cannot be undone.
                </p>
            </div>
            <div className="delete-modal-actions">
                <button
                    className="btn btn-cancel"
                    onClick={onClose}
                    disabled={isDeleting}
                >
                    Cancel
                </button>
                <button
                    className="btn btn-delete"
                    onClick={handleConfirm}
                    disabled={isDeleting}
                >
                    {isDeleting ? (
                        <>
                            <span className="spinner"></span> Deleting...
                        </>
                    ) : (
                        'Yes, Delete'
                    )}
                </button>
            </div>
        </Modal>
    );
};

export default DeleteConfirmationModal;
