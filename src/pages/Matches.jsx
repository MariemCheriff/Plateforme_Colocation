import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { useCookies } from 'react-cookie';
import {MatchGig, Navbar } from "../components";
import "./Matches.css";



const Matches = () => {
  const [matchedUsers, setMatchedUsers] = useState([]);
  const [cookies] = useCookies(['userId', 'token']);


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

    if (cookies.token) {
        fetchMatchedUsers();
    }
}, [cookies.token]);


  return (
    <div className="matches">
    <header className='navbar'>
    <Navbar />
    </header>
      <main className="background-parent">
        <section className="matchesbox">
            <h4 className="matcheslabel">
            Matches
            </h4>
            <div className='matches-container'>
          <MatchGig />
          </div>
        </section>
        <div className="all-rights-reserved-wrapper">
          <div className="all-rights-reserved">2024 © All rights reserved.</div>
        </div>
      </main>
      
    </div>
  );
};

export default Matches;
