import React from 'react';
import { NaiveListItem } from './NaiveListItem';

export const NaiveList = ({ items, onToggleFavorite }) => {
    return (
        <div className="list-content">
            {items.map(item => (
                <NaiveListItem
                    key={item.id}
                    item={item}
                    onToggleFavorite={onToggleFavorite}
                />
            ))}
        </div>
    );
};
