import "./BinomiSocial.css";

const BinomiSocial = () => {
  return (
    <div className="socials">
      <a className="social-media-logo-parent">
        <img
          className="social-media-logo"
          loading="lazy"
          alt=""
          src="/social-medialogo.svg"
        />
        <div className="facebook">Facebook</div>
      </a>
      <a className="social-media-logo-group">
        <div className="social-media-logo1">
          <div className="icon-background">
            <div className="bg" />
            <div className="bg1" />
            <div className="bg2" />
          </div>
          <img
            className="instagram-icon"
            loading="lazy"
            alt=""
            src="/instagram.svg"
          />
        </div>
        <div className="instagram">Instagram</div>
        
      </a>
      <a className="linkedin-svgrepocom-parent">
        <img
          className="linkedin-svgrepocom-icon"
          loading="lazy"
          alt=""
          src="/linkedin-svgrepocom.svg"
        />
        <div className="linkedin">Linkedin</div>
      </a>
    </div>
  );
};

export default BinomiSocial;
