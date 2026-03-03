import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useCookies } from 'react-cookie';


import "./Menu.css";

const Menu = () => {
  
  const navigate = useNavigate();
  const [cookies,useCookie,removeCookie] = useCookies(['userId', 'token']);

  const handleLogout = () => {
    console.log("Removing cookies");
    removeCookie('userId', { path: '/' });
    removeCookie('token', { path: '/' });

    navigate('/login');
}
    

  return (
    <div className="menu">
      <div className="divmt-8margin">
        <button className="divmt-8" onClick={() => navigate('/editprofile')}>
          <div className="link">
            <div className="svgmargin">
              <div className="svg4">
                <img className="frame-icon1" alt="" src="/frame.svg" />
              </div>
            </div>
            <div className="textbtn-wrapper">
              <b className="textbtn">Paramètres du compte</b>
            </div>
          </div>
        </button>
      </div>
      <div className="divmt-6margin">
        <div className="divmt-6">
          <button className="link1" onClick={() => navigate('/contact')}>
            <div className="svgmargin-wrapper">
              <div className="svgmargin1">
                <div className="svg5">
                  <img className="frame-icon2" alt="" src="/frame-1.svg" />
                </div>
              </div>
            </div>
            <div className="txt">Contact</div>
          </button>
          <div className="button9" onClick={handleLogout}>
            <div className="svgmargin-container">
              <div className="svgmargin2">
                <div className="svg6">
                  <img className="frame-icon3" alt="" src="/frame-2.svg" />
                </div>
              </div>
            </div>
            <button className="txt1">Déconnexion</button>
          </div>
        </div>
      </div>
    </div>
  );
  }

export default Menu;
