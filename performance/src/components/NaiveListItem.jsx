import React from 'react';
import { Heart } from 'lucide-react';

export const NaiveListItem = ({ item, onToggleFavorite }) => {
    // Artificial slowdown to exaggerate React's rendering bottleneck
    // This simulates a complex component (e.g. nested elements, calculations)
    const startTime = performance.now();
    while (performance.now() - startTime < 0.2) {
        // block for 0.2ms per item
    }

    return (
        <div className="list-item">
            <div className="item-avatar" style={{ backgroundColor: item.color }}>
                {item.initials}
            </div>

            <div className="item-details">
                <div className="item-name">{item.name}</div>
                <div className="item-email">{item.email}</div>
            </div>

            <div>
                <span className={`status-badge status-${item.status}`}>
                    {item.status}
                </span>
            </div>

            <div style={{ display: 'flex', justifyContent: 'flex-end' }}>
                <button
                    className={`fav-btn ${item.isFavorite ? 'active' : ''}`}
                    onClick={() => onToggleFavorite(item.id)}
                    aria-label="Toggle favorite"
                >
                    <Heart size={20} />
                </button>
            </div>
        </div>
    );
};
