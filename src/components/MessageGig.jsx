import React, { useReducer, useRef } from 'react';
import "./MessageGig.css";

const MessageGig = ({ user }) => {
    const getTimeSince = (timestamp) => {
        const matchDate = new Date(timestamp);
        const now = new Date();
        const diffInSeconds = Math.floor((now - matchDate) / 1000);
        const minutes = Math.floor(diffInSeconds / 60);
        const hours = Math.floor(minutes / 60);
        const days = Math.floor(hours / 24);

        if (hours < 1) {
            return `${minutes} minutes ago`;
        } else if (hours < 24) {
            return `${hours} hours ago`;
        } else {
            return `${days} days ago`;
        }
    };

        return (
            <div className="divbox-content-inner" onClick={user.onClick}>
                <div className="profile-and-info">
                    <img className="avatar-icon" loading="lazy" alt={`${user.name}'s avatar`} src={user.pfp1 ? `http://localhost:3000/uploads/${user.pfp1}` : "/profile.svg"} />
                    <div className="divflex1">
                        <b className="tu-as-un">{user.name} {user.lastname}</b>
                        <b className="jours">{getTimeSince(user.createdAt)}</b>
                        <b className="aucune-action-disponible">Click to message.</b>
                    </div>
                </div>
            </div>
        );
    };

export default MessageGig;
