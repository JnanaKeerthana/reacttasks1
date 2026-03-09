import React from 'react';

const ItemList = ({ items, loading }) => {
  if (loading) {
    return <div className="loading">Loading items...</div>;
  }

  if (items.length === 0) {
    return <div className="loading">No items found.</div>;
  }

  return (
    <div className="items-grid">
      {items.map((item, index) => (
        <div 
          className="item-card" 
          key={item.id}
          style={{ animationDelay: `${index * 0.05}s` }}
        >
          <h2 className="item-title">{item.title}</h2>
          <p className="item-body">{item.body}</p>
        </div>
      ))}
    </div>
  );
};

export default ItemList;
