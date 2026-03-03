import React, { useState } from 'react';
import { FaHome, FaInfoCircle, FaTimes, FaHeart, FaCheckCircle, FaChevronLeft, FaChevronRight } from 'react-icons/fa';
import "./SwipeComponent.css";



const ProfileImageNav = ({ activeIndex, imageCount, onShowHouseDetails, onShowUserInfo, userId, isHomeOwner }) => (
    <div className="profile-image-nav">
    <button className="nav-button home-button" onClick={() => {
        if (!isHomeOwner) {
          alert("Cet utilisateur n'est pas propriétaire !");
          return;
        }
        onShowHouseDetails(userId);
      }}>
      <FaHome size={24} />
    </button>
    <div className="image-nav">
      <div className="nav-indicators">
        {[...Array(imageCount)].map((_, index) => (
          <div key={index} className={`nav-indicator ${index === activeIndex ? 'active' : ''}`} />
        ))}
      </div>
    </div>
    <button className="nav-button info-button" onClick={() => onShowUserInfo(userId)}>
      <FaInfoCircle size={24} />
    </button>
  </div>
);


function calculateAge(birthdate) {
  const birthDate = new Date(birthdate);
  const today = new Date();
  let age = today.getFullYear() - birthDate.getFullYear();
  const m = today.getMonth() - birthDate.getMonth();
  
  if (m < 0 || (m === 0 && today.getDate() < birthDate.getDate())) {
    age--; 
  }
  
  return age;
}

const ProfileInfoHeader = ({ name, age }) => (
  <div className="profile-info-header">
    <h2 className="profile-name">{name}&nbsp;</h2>
    <span className="profile-age">{age}&nbsp;</span>
    <FaCheckCircle className="profile-verification-icon" color='DD0000' />
  </div>
);

const ProfileInfoDetails = ({ location, designation }) => (
  <div className="profile-info-details">
    <div className="profile-location">
      <span className="profile-location-text">{location},&nbsp;</span>
    </div>
    <div className="profile-designation">
      <span className="profile-designation-text">{designation}</span>
    </div>
  </div>
);

const InteractionButtons = () => (
  <div className="interaction-buttons">
    <button className="action-button reject">
      <FaTimes size={40} color="#FF3B30" /> {/* Customize size and color as needed */}
    </button>
    <button className="action-button accept">
      <FaHeart size={40} color="#34C759" /> {/* Customize size and color as needed */}
    </button>
  </div>
);


const SwipeComponent = ({ user, onSwipe, onShowHouseDetails, onShowUserInfo }) => {
  if (!user) return <p>Loading user data...</p>;

  const { name, lastname, birthdate, governorate, delegation, pfp1, pfp2, pfp3 } = user;
  const baseURL = 'http://localhost:3000/uploads/';
  const defaultImage = '/image1@2x.png';

  // Update to create full URL path for images
  const userImages = [
    pfp1 ? `${baseURL}${pfp1}` : defaultImage,
    pfp2 ? `${baseURL}${pfp2}` : defaultImage,
    pfp3 ? `${baseURL}${pfp3}` : defaultImage
  ];

  const [activeIndex, setActiveIndex] = useState(0);
  const age = calculateAge(birthdate);

  const handleShowHouseDetails = () => {
    if (!isHomeOwner) {
      alert("You are not a homeowner.");
      return;
    }
    onShowHouseDetails(user.userId);
  };
  
  const goToPrev = () => {
    setActiveIndex((prev) => (prev - 1 + userImages.length) % userImages.length);
  };

  const goToNext = () => {
    setActiveIndex((prev) => (prev + 1) % userImages.length);
  };

  const handleSwipe = (direction) => {
    onSwipe(direction);
  };




return (
  <div className="swipe-card">
    <FaChevronLeft onClick={goToPrev} className="nav-arrow left" size={24} />
    <ProfileImageNav
      activeIndex={activeIndex}
      imageCount={userImages.length}
      onShowHouseDetails={onShowHouseDetails}
      onShowUserInfo={onShowUserInfo} 
      userId={user.userId}
      isHomeOwner={user.isHomeOwner}
    />
    <div className="profile-image" style={{ backgroundImage: `url(${userImages[activeIndex]})` }} />
    <div className="profile-info">
    <ProfileInfoHeader name={`${name} ${lastname}`} age={age} />
    <ProfileInfoDetails location={governorate} designation={delegation} />
    </div>
    <FaChevronRight onClick={goToNext} className="nav-arrow right" size={24} />
    <div className="interaction-buttons">
      <button className="reject" onClick={() => handleSwipe('left')}>
        <FaTimes size={24} color="#FF3B30"/>
      </button>
      <button className="accept" onClick={() => handleSwipe('right')}>
        <FaHeart size={24} color="#34C759" />
      </button>
    </div>
    
  </div>
);
};




export default SwipeComponent;