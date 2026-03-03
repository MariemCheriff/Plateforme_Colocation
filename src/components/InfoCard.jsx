import React from 'react';
import "./InfoCard.css";
import { FaMoneyBillWave, FaCity, FaMapMarkedAlt, FaBriefcase } from 'react-icons/fa';

const InfoDisplay = ({ userInfo }) => {
  if (!userInfo) return <div>Loading...</div>;
  const preferences = Array.isArray(userInfo.preferences) ? userInfo.preferences.join(', ') : userInfo.preferences;

  return (
    <div className="swipecomponent">
      <img className="frame-icon" alt="" src="/frame.svg" />
      <div className="profile-content">
        <div className="profile-information">
          <div className="profile">
            <img className="profile-icon1" alt="" src={userInfo.pfp1 ? `http://localhost:3000/uploads/${userInfo.pfp1}` : "/profile-1@2x.png"} />
            <div className="name-wrapper">
              <div className="name">{userInfo.name}</div>
            </div>
          </div>
        </div>
      </div>
      <div className="profile-attributes">
        <div className="main-attributes">
          <div className="title">Informations</div>
          <div className="additional-attributes">
            <div className="budget">
              <div className="label">Budget: {userInfo.budget}</div>
            </div>
            <div className="address1">
              <div className="label">Gouvernorat: {userInfo.governorate}</div>
            </div>
            <div className="address2">
              <div className="label">Delegation: {userInfo.delegation}</div>
            </div>
            <div className="address3">
              <div className="label">Occupation: {userInfo.occupation}</div>
            </div>
          </div>
          <div className="title2">Bio</div>
        </div>
        <div className="profile-description">
          <div className="description">
            {userInfo.bio}
          </div>
          <div className="title2">A propos</div>
        </div>
        <div className="interests">
        <div className="profile-description">
          <div className="description">
            {preferences}
          </div>
        </div>
        </div>
      </div>
    </div>
  );
};

export default InfoDisplay;
