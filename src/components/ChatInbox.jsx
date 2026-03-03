import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { useCookies } from 'react-cookie';
import './ChatInbox.css';
import MessageGig from './MessageGig';

const ChatInbox = ({ onSelectUser }) => {
    const [matchedUsers, setMatchedUsers] = useState([]);
    const [cookies] = useCookies(['token']);

    useEffect(() => {
        const fetchMatchedUsers = async () => {
            try {
                const { data } = await axios.get('http://localhost:3000/matched-users', {
                    headers: { Authorization: `Bearer ${cookies.token}` }
                });
                setMatchedUsers(data);
            } catch (error) {
                console.error('Error fetching matched users:', error);
            }
        };

        fetchMatchedUsers();
    }, [cookies.token]);

    return (
        <section className="chat-inbox">
            <h2 className="chat-inbox__header">Conversations</h2>
            <main className="background-parent">
                <div className='matches-container'>
                    {matchedUsers.map((user) => (
                        <div key={user.userId} onClick={() => onSelectUser(user)}>
                        <MessageGig user={user} />
                      </div>
                    ))}
                </div>
            </main>
        </section>
    );
};

export default ChatInbox;
