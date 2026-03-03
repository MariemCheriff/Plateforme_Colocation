import "./FrameComponentContact.css";

const FrameComponentContact = () => {
  return (
    <div className="frame-parent72">
      <div className="frame-wrapper7">
        <div className="contact-info-parent">
          <div className="contact-info">
            <div className="phone">
              <img className="icons5" loading="lazy" alt="" src="/icons1.svg" />
              <div className="div4">+216 52471814</div>
            </div>
            <div className="mail2">
              <img
                className="icons6"
                loading="lazy"
                alt=""
                src="/icons-1.svg"
              />
              <div className="paulogmailcom">Paulo@gmail.com</div>
            </div>
            <div className="location1">
              <img
                className="location-icon1"
                loading="lazy"
                alt=""
                src="/location1.svg"
              />
              <div className="rue-de-xxxx">{`09 rue de xxxx `}</div>
            </div>
          </div>
          <div className="socials">
            <div className="social-media-logo-container">
              <img
                className="social-media-logo2"
                loading="lazy"
                alt=""
                src="/social-media-logo1.svg"
              />
              <button className="facebook">Facebook</button>
            </div>
            <div className="social-media-logo-parent1">
              <div className="social-media-logo3">
                <div className="bg-parent">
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
              <button className="instagram">Instagram</button>
            </div>
            <div className="linkedin-svgrepocom-parent">
              <img
                className="linkedin-svgrepocom-icon"
                loading="lazy"
                alt=""
                src="/linkedin-svgrepocom.svg"
              />
              <button className="linkedin">Linkedin</button>
            </div>
          </div>
        </div>
      </div>
      <div className="button13">
        <div className="frame-parent73">
          <div className="frame-parent74">
            <div className="frame-parent75">
              <div className="label-parent12">
                <div className="label32">Prenom</div>
                <input className="text-field15" type="text" />
                <div className="label33">Numéro de téléphone</div>
              </div>
              <div className="label-parent13">
                <div className="label34">Nom</div>
                <input className="text-field16" type="text" />
              </div>
            </div>
            <div className="text-field17">
              <img className="image-4-icon1" alt="" src="/image-4@2x.png" />
              <div className="icons-container">
                <select className="icons7" />
              </div>
              <input
                className="text-field-item"
                placeholder="+216"
                type="text"
              />
            </div>
          </div>
          <div className="label-parent14">
            <div className="label35">
              <span>{`Email `}</span>
              <span className="span2">*</span>
            </div>
            <input className="text-field18" type="text" />
          </div>
          <div className="label-parent15">
            <div className="label36">Message</div>
            <textarea className="text-field19" />
          </div>
        </div>
        <button className="button14">
          <div className="btn3">
            <div className="envoyer">Envoyer</div>
          </div>
        </button>
      </div>
    </div>
  );
};

export default FrameComponentContact;
