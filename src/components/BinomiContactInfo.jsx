import "./BinomiContactInfo.css";

const BinomiContactInfo = () => {
  return (
    <div className="contact-info">
      <div className="phone">
        <img className="icons" loading="lazy" alt="" src="/phoneicons.svg" />
        <div className="div">+216 52471814</div>
      </div>
      <div className="mail">
        <img className="icons1" loading="lazy" alt="" src="/mailicons-1.svg" />
        <div className="paulogmailcom">Binomi@contact.com</div>
      </div>
      <div className="location1">
        <img
          className="location-icon"
          loading="lazy"
          alt=""
          src="/location.svg"
        />
        <div className="rue-de-xxxx">{`09 rue de xxxx `}</div>
      </div>
    </div>
  );
};

export default BinomiContactInfo;
