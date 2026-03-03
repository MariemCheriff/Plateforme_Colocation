import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { useCookies } from 'react-cookie';
import "./HouseCard.css";

const HouseCard = ({ userId }) => {
  const [houseDetails, setHouseDetails] = useState(null);
  const [cookies] = useCookies(['token']);

  useEffect(() => {
    const fetchHouseDetails = async () => {
      try {
        const { data } = await axios.get(`http://localhost:3000/user/${userId}/house-details`, {
            headers: { Authorization: `Bearer ${cookies.token}` }
        });
        setHouseDetails(data);
      } catch (error) {
        console.error('Failed to fetch house details:', error);
      }
    };

    if (userId) {
      fetchHouseDetails();
    }
  }, [userId, cookies.token]);

  if (!houseDetails) return <div>Loading house details...</div>;

  return (
    <div className="swipecomponent1">
      <div className="swiper-viewport">
        <div className="listing-container">
          {/* Dynamic image from house details */}
          <img className="picture-icon" alt="House" src={houseDetails.homepic1 ? `http://localhost:3000/uploads/${houseDetails.homepic1}` : "/picture@2x.png"} />
        </div>
        <div className="listing-information">
          <div className="component">
            <div className="details-container">
              <div className="listing-summary">
                <div className="adress1">
                
                  <div className="location-icon-container">
                    <img
                      className="location-marker-icon"
                      alt=""
                      src="/location-marker.svg"
                    />
                  </div>
                  <div className="title4">Gouvernorat: {houseDetails.governorate || "Not provided"}</div>
                </div>
                <div className="adress1">
                  <div className="location-icon-container">
                    <img
                      className="location-marker-icon"
                      alt=""
                      src="/location-marker.svg"
                    />
                  </div>
                  <div className="title4">Delegation: {houseDetails.delegation || "Not provided"}</div>
                </div>
                <div className="loyer">
                  <div className="item-icons">
                    <img
                      className="item-labels-icon"
                      alt=""
                      src="/item-labels.svg"
                    />
                  </div>
                  <div className="title5">Loyer: {houseDetails.rent || "Not provided"}</div>
                </div>

                <div className="roomnumbers">
                  <div className="vector-wrapper2">
                    <img className="vector-icon7" alt="" src="/vector2.svg" />
                  </div>
                  <div className="subtitle1">Nombre de chambres: {houseDetails.roomsNumber || "Not provided"}</div>
                </div>
                <div className="currentcolocs">
                  <div className="currentcolocs-wrapper">
                    <img
                      className="currentcolocs-icon"
                      alt=""
                      src="/currentcolocs.svg"
                    />
                  </div>
                  <div className="subtitle2">Nombre de colocs: {houseDetails.colocs || "Not provided"}</div>
                </div>
              </div>
            </div>
            <div className="listing-description">
              <b className="title6">Description</b>
              <div className="description1">
                {houseDetails.description || "No description available."}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default HouseCard;
