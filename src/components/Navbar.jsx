import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { useCookies } from 'react-cookie';
import "./Navbar.css";
import Menu from  "../components/Menu";
import { FaBars, FaTimes } from 'react-icons/fa';
import {useNavigate} from 'react-router-dom';

const Navbar = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  const [userProfile, setUserProfile] = useState(null);
  const [showProfileMenu, setShowProfileMenu] = useState(false);  // Add this line
  const [cookies] = useCookies(['userId', 'token']);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchUserProfile = async () => {
      try {
        const response = await axios.get('http://localhost:3000/user', {
          headers: { 
            Authorization: `Bearer ${cookies.token}`
          },
          params: { userId: cookies.userId }
        });
        setUserProfile(response.data);
      } catch (error) {
        console.error('Error fetching user profile:', error);
      }
    };

    if (cookies.userId && cookies.token) {
      fetchUserProfile();
    }
  }, [cookies.userId, cookies.token]);

  const toggleMenu = () => {
    setMenuOpen(!menuOpen);
  };

  const handleProfileClick = () => {
    setShowProfileMenu(!showProfileMenu);
  };


  return (
    <header className="navbar2">
      <div className="logo-container" >
        <div className="logo1">
          <img
            className="logooo-removebg-preview-6-icon2"
            loading="lazy"
            alt="Logo"
            src="/logoooremovebgpreview-6@2x.png"
          />
          <div className="logooo-removebg-preview-7-container" >
            <img
              className="logooo-removebg-preview-7-icon2"
              loading="lazy"
              alt="Second Logo"
              src="/logoooremovebgpreview-7@2x.png"
            />
          </div>
        </div>
      </div>
      <div className="profile-container">
        <div className="items-parent">
          <div className="items2">
            <div className="home-icon" >
              <img
                className="uilhome-alt-icon2"
                loading="lazy"
                alt="Dashboard Icon"
                src="/uilhomealt.svg"
                onClick={() => navigate("/dashboard")}
              />
              <div className="mdideal-outline2" >
                <img
                  className="user-group-icon2"
                  loading="lazy"
                  alt="Matches Icon"
                  src="/user-group.svg"
                  onClick={() => navigate("/matches")}
                />
              </div>
              <img
                className="uilmessage-icon2"
                loading="lazy"
                alt="Chat Icon"
                src="/uilmessage@2x.png"
                onClick={() => navigate("/chat")}
              />
            </div>
          </div>
        </div>
      </div>
      <div className="navbar-inner2">
        <div className="frame-parent64">
          <button className="button10" onClick={() => navigate('/addRoom')}>
            <div className="profile-image-container-wrapper">
              <img
                className="profile-image-container"
                alt="Profile"
                src="/profile-image-container.svg"
              />
            </div>
            <div className="ajouter-chambre2">Ajouter Chambre</div>
          </button>
          <div className="profile-icon" onClick={handleProfileClick}>
            
          
  <img src={userProfile?.pfp1 ? `http://localhost:3000/uploads/${userProfile.pfp1}` : "/profile.svg"} 
    alt="Profile"
    style={{ width: '40px', height: '40px', borderRadius: '50%' }}
  />
  {showProfileMenu && <Menu />}

        </div>
        </div>
      </div>
      <button className="menu-toggle" onClick={toggleMenu}>
        {menuOpen ? <FaTimes /> : <FaBars />}
      </button>
      {menuOpen && (
        <div className="menu">
          <a href="/dashboard">Dashboard</a>
          <a href="/matches">Matches</a>
          <a href="/chat">Chat</a>
          <a href="/profile">Profile</a>
          <button onClick={() => navigate('/addRoom')}>Add Room</button>
        </div>
      )}
    </header>
  );
};

export default Navbar;
