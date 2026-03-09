import React from 'react';
import { OptimizedListItem } from './OptimizedListItem';

export const OptimizedList = ({ items, onToggleFavorite }) => {
    return (
        <div className="list-content">
            {items.map(item => (
                <OptimizedListItem
                    key={item.id}
                    item={item}
                    onToggleFavorite={onToggleFavorite}
                />
            ))}
        </div>
    );
};
