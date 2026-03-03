import React, { useState, useEffect } from 'react';
import axios from 'axios';
import "./MatchGig.css";
import { useCookies } from 'react-cookie';
import { useNavigate } from "react-router-dom";


const MatchGig = () => {
    const [matches, setMatches] = useState([]);
    const [cookies] = useCookies(['userId', 'token']);
    const navigate = useNavigate();


    useEffect(() => {
        const fetchMatches = async () => {
            try {
                const { data } = await axios.get('http://localhost:3000/matched-users', {
                    headers: {
                        Authorization: `Bearer ${cookies.token}`
                    }
                });
                console.log(data);
                setMatches(data);
            } catch (err) {
                console.error('Error fetching matches:', err);
            }
        };

        fetchMatches();
    }, []);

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
        <div className="divbox-content" onClick={() => navigate("/chat")}>
            {matches.map(match => (
                <div key={match.userId} className="divbox-content-inner">
                    <div className="profile-and-info">
                        <img className="avatar-icon" loading="lazy" alt={`${match.name}'s avatar`} src={match.pfp1 ? `http://localhost:3000/uploads/${match.pfp1}` : "/profile.svg"}  />
                        <div className="divflex1">
                            <b className="tu-as-un">{match.name} {match.lastname}</b>
                            <b className="jours">{getTimeSince(match.createdAt)}</b>
                            <b className="aucune-action-disponible">Click to message.</b>
                        </div>
                    </div>
                    
                </div>
            ))}
        </div>
    );
};

export default MatchGig;
