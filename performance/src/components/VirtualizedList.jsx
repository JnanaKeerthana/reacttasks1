import React, { memo } from 'react';
import { FixedSizeList as List } from 'react-window';
import { OptimizedListItem } from './OptimizedListItem';

// We wrap the Row in React.memo for extra performance, though react-window handles
// most of the optimization.
const Row = memo(({ index, style, data }) => {
    const { items, onToggleFavorite } = data;
    const item = items[index];

    return (
        <div style={style}>
            <OptimizedListItem
                item={item}
                onToggleFavorite={onToggleFavorite}
            />
        </div>
    );
});

export const VirtualizedList = ({ items, onToggleFavorite, containerHeight = 600 }) => {
    // Pass items and callback as itemData to make them accessible inside Row
    const itemData = {
        items,
        onToggleFavorite
    };

    return (
        <List
            height={containerHeight}
            itemCount={items.length}
            itemSize={76} // Exact height of the list item (padding + line height)
            width="100%"
            itemData={itemData}
            className="scroll-area"
            style={{ overflowX: 'hidden' }}
        >
            {Row}
        </List>
    );
};
