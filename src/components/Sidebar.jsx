import React, { useState } from 'react';
import "./Sidebar.css";
import { useNavigate } from "react-router-dom";

const Sidebar = () => {
  const navigate = useNavigate();
  const [selected, setSelected] = useState('');

  return (
    <div className="sidebar">
      <button className={`sidebar-button ${selected === 'profile' ? 'selected' : ''}`}
              onClick={() => {
                navigate('/editprofile');
                setSelected('profile');
              }}>
        <div className="sidebar-text">Editer ton profil</div>
      </button>
      <button className={`sidebar-button ${selected === 'preferences' ? 'selected' : ''}`}
              onClick={() => {
                navigate('/editpreferences');
                setSelected('preferences');
              }}>
        <div className="sidebar-text">Editer tes préférences</div>
      </button>
      <button className={`sidebar-button ${selected === 'password' ? 'selected' : ''}`}
              onClick={() => {
                navigate('/editpassword');
                setSelected('password');
              }}>
        <div className="sidebar-text">Changer le mot de passe</div>
      </button>
    </div>
  );
};

export default Sidebar;
