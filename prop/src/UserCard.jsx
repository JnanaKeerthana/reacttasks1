import React from 'react';
import './UserCard.css';

const UserCard = ({ name, age, avatar }) => {
  return (
    <div className="user-card">
      <div className="card-header">
        <img src={avatar} alt={`${name}'s avatar`} className="user-avatar" />
      </div>
      <div className="card-body">
        <h3 className="user-name">{name}</h3>
        <p className="user-age">Age: <span>{age}</span></p>
      </div>
    </div>
  );
};

export default UserCard;
