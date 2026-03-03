import PhoneInput from 'react-phone-input-2';
import 'react-phone-input-2/lib/style.css';
import React, { useState, useRef } from 'react';
import DatePicker from 'react-datepicker';
import 'react-datepicker/dist/react-datepicker.css';
import './FormFrame.css';



  

const FormFrame = ({
  name, setName, lastname, setLastname, phonenb, setPhonenb, birthdate, setBirthdate,
  gender, setGender, file, setPfp1, governorate, setGovernorate, delegation, setDelegation,
  occupation, setOccupation, budget, setBudget, bio, setBio
}) => {

  const delegations = {
    Ariana: ["Ariana", "Ettadhamen", "Kalaat El Andalous", "Mnihla", "Raoued", "Sidi Thabet", "Soukra"],
    Beja: ["Amdoun", "Beja", "Goubellat", "Majaz al Bab", "Nefza", "Teboursouk", "Testour", "Thibar"],
    'Ben Arous': ["Ben Arous", "Bou Mhel el-Bassatine", "El Mourouj", "Ezzahra", "Fouchana", "Hammam Chott", "Hammam Lif", "Mohamedia", "Medina Jedida", "Megrine", "Mornag", "Rades"],
    Bizerte: ["Bizerte", "Djoumime", "El Alia", "Ghar El Melh", "Ghezala", "Mateur", "Menzel Bourguiba", "Menzel Jemil", "Ras Jebel", "Sejenane", "Tinja", "Utica", "Zarzouna"],
    Gabès: ["Gabes", "Ghannouch", "Hamma", "Mareth", "Matmata", "Menzel Habib", "Metouia"],
    Gafsa: ["Belkhir", "Gafsa", "Guetar", "Ksar", "Mdhila", "Metlaoui", "Oum Larais", "Redeyef", "Sened", "Sidi Aich"],
    Jendouba: ["Ain Draham", "Bilta|Balta", "Bou Salem", "Fernana", "Ghardimaou", "Jendouba", "Oued Melliz", "Tabarka"],
    Kairouan: ["Alaâ", "Bouhajla", "Chebika", "Echrarda", "Haffouz", "Hajeb El Ayoun", "Kairouan", "Nasrallah", "Oueslatia", "Sbikha"],
    Kasserine: ["Ayoun", "Ezzouhour", "Feriana", "Foussana", "Hassi El Ferid", "Hidra", "Jedelienne", "Kasserine", "Magel Bel Abbes", "Sbeitla", "Sbiba", "Thala"],
    Kebili: ["Douz North", "Douz South", "Faouar", "Kebili North", "Kebili South", "Souk El Ahed"],
    Kef: ["Dahmani", "Es Sers", "Jerissa", "Kalaa Khasbat", "Kalaat Senane", "Kef East", "Kef West", "Ksour", "Nebeur", "Sakiet Sidi Youssef", "Tajerouine", "Touiref"],
    Mahdia: ["Boumerdes", "Chebba", "Chorbane", "El Djem", "Hbira", "Ksour Essef", "Mahdia", "Melloulech", "Ouled Chamekh", "Sidi Alouane", "Souassi"],
    Manouba: ["Borj El Amri", "Douar Hicher", "El Battan", "Jedaida", "Manouba", "Mornaguia", "Oued Ellil", "Tebourba"],
    Medenine: ["Ben Gardane", "Beni Khedache", "Djerba Ajim", "Djerba Midoun", "Djerba Houmt Souk", "Medenine North", "Medenine South", "Sidi Makhlouf", "Zarzis"],
    Monastir: ["Bekalta", "Bembla", "Beni Hassen", "Jammel", "Ksar Hellal", "Ksibet El Mediouni", "Moknine", "Monastir", "Ouerdanine", "Sahline", "Sayada-Lamta-Bou Hjar", "Teboulba", "Zeramdine"],
    Nabeul: ["Beni Khalled", "Beni Khiar", "Bou Argoub", "Dar Chaabane El Fehri", "El Mida", "Grombalia", "Hammam Ghezaz", "Hammamet", "Haouaria", "Kelibia", "Korba", "Menzel Bouzelfa", "Menzel Temime", "Nabeul", "Soliman", "Takelsa"],
    Sfax: ["Agareb", "Bir Ali Ben Khelifa", "El Amra", "El Ghraiba", "Hencha", "Jebeniana", "Kerkennah", "Mahres", "Menzel Chaker", "Sakiet Eddaier", "Sakiet Ezzit", "Sfax Medina", "Sfax West", "Sfax South", "Skhira", "Thyna"],
    'Sidi Bouzid': ["Bir El Hfay", "Jelma", "Mazzouna", "Meknassi", "Menzel Bouzaiene", "Ouled Haffouz", "Regueb", "Sabalat Ouled Asker", "Sidi Ali Ben Aoun", "Sidi Bouzid East", "Sidi Bouzid West", "Souk Jedid"],
    Siliana: ["Bargou", "Bouarada", "El Aroussa", "El Krib", "Gaafour", "Kesra", "Makthar", "Rouhia", "Sidi Bourouis", "Siliana North", "Siliana South"],
    Sousse: ["Akouda", "Bouficha", "Enfidha", "Hammam Sousse", "Hergla", "Kalaa Kebira", "Kalaa Sghira", "Kondar", "M'Saken", "Sidi Bou Ali", "Sidi El Heni", "Sousse Jaouhara", "Sousse Medina", "Sousse Riadh", "Sousse Sidi Abdelhamid", "Zaouiet Ksibet Thrayet"],
    Tataouine: ["Bir Lahmar", "Dhiba", "Ghomrassen", "Remada", "Samar", "Tataouine"],
    Tozeur: ["Degueche", "Hazoua", "Nefta", "Tameghza", "Tozeur"],
    Tunis: ["Bab Bhar", "Bab Souika", "Carthage", "El Khadra City", "Djebel Djelloud", "El Haraïria", "El Kabaria", "El Menzah", "El Omrane", "El Omrane Supérieur", "El Ouardia", "Ettahrir", "Ezzouhour", "La Goulette", "La Marsa", "Le Bardo", "Le Kram", "Medina", "Sidi El Béchir", "Sidi Hassine", "Sijoumi"],
    Zaghouan: ["Bir Mchergua", "Fahs", "Nadhour", "Saouaf", "Zaghouan", "Zriba"]
  };

  const fileInputRef = useRef();


  const handleFileChange = (e) => {
    if (e.target.files[0]) { // Check if the file is present
        setPfp1(e.target.files[0]); // Store the single file object
    }
}

 const handleBoxClick = () => {
    fileInputRef.current.click();
  };

  const DatePickerInput = ({ label, selected, onChange }) => (
    <div className="date-input">
      <label>{label}</label>
      <DatePicker selected={selected} onChange={onChange} className="date-input" />
    </div>
  );
  
  const GenderSelection = ({ selectedValue, onChange }) => (
    <div className="gender-selection">
    <label>Gender</label>
      <div className='gndr-btns'>
      <button
        type="button"
        onClick={() => onChange('Male')}
        className={`gender-selection-button ${selectedValue === 'Male' ? 'selected' : ''}`}
      >
        Mâle
      </button>
      <button
        type="button"
        onClick={() => onChange('Female')}
        className={`gender-selection-button ${selectedValue === 'Female' ? 'selected' : ''}`}
      >
        Femelle
      </button>
      </div>
    </div>
  );
  
  const OccupationSelection = ({ selected, onChange }) => (
    <div className="input-wrapper">
      <label>Occupation</label>
      <select name="occupation" id="occupation" value={selected} onChange={(e) => onChange(e.target.value)} className="select-input">
        <option value="étudiant">Étudiant</option>
        <option value="jeune professionel">Jeune Professionel</option>
      </select>
    </div>
  );
  
  const BudgetInput = ({ value, onChange }) => (
    <div className="input-wrapper">
      <label>Budget de colocation</label>
      <input type="number" value={value} onChange={onChange} className="budget-input" />
    </div>
  );
  
  // governorateSelection Component
  const GovernorateSelection = ({ selected, onChange }) => (
    <div className="select-wrapper">
      <label htmlFor="governorate">Gouvernorat</label>
      <select
        name="governorate"
        id="governorate"
        value={selected}
        onChange={(e) => onChange(e.target.value)}
        className="select-input"
      >
        <option value="">Sélectionner le gouvernorat</option>
        {Object.keys(delegations).map(governorate => (
          <option key={governorate} value={governorate}>{governorate}</option>
        ))}
      </select>
    </div>
  );
  

  const DelegationSelection = ({ governorate, selected, onChange }) => (
    <div className="select-wrapper">
      <label htmlFor="delegation">Délégation</label>
      <select
        name="delegation"
        id="delegation"
        value={selected}
        onChange={(e) => onChange(e.target.value)}
        className="select-input"
        disabled={!governorate}
      >
        <option value="">Sélectionner la délégation</option>
        {governorate && delegations[governorate].map(delegation => (
          <option key={delegation} value={delegation}>{delegation}</option>
        ))}
      </select>
    </div>
  );
  
  
  const TextareaInput = ({ label, value, onChange }) => (
    <div className="textarea-wrapper">
      <label>{label}</label>
      <textarea value={value} onChange={onChange} />
    </div>
  );



  return (
    <div className="form-container">
      <div className="form-inputs">
      <div className="set1"> 
        <div className="form-row1">
        <LabeledInput
            label="Prénom"
            name="lastname"
            value={lastname}
            onChange={(e) => setLastname(e.target.value)}
            type="text"
          />

        <LabeledInput
            label="Nom"
            name="name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            type="text"
          />
        </div>
        <div className="form-row2">
        <PhoneNumberInput
          value={phonenb}
          onChange={setPhonenb}
        />
          <DatePickerInput className="date-input" label="Date de naissance" selected={birthdate} onChange={setBirthdate} />
        </div>
        <div className="form-row25">
        <GenderSelection selectedValue={gender} onChange={setGender} />
        </div>
        
        <div className="form-row3">
        <GovernorateSelection selected={governorate} onChange={setGovernorate} />
        <DelegationSelection governorate={governorate} selected={delegation} onChange={setDelegation} />
        </div>
        </div>
        <div className="set2">
        <div className="form-row4">
          <OccupationSelection selected={occupation} onChange={setOccupation} />
          <LabeledInput
            label="Budget"
            name="budget"
            value={budget}
            onChange={(e) => setBudget(e.target.value)}
            type="text"
          />
        </div>
        <LabeledInput
            label="Bio"
            name="bio"
            value={bio}
            onChange={(e) => setBio(e.target.value)}
            type="textarea"
          />

        </div>
      </div>
      <div className="image-drop-section">
        <div className={`upload-box ${file ? 'upload-box-has-files' : ''}`}
            onClick={handleBoxClick}>
            <input
                type="file"
                onChange={handleFileChange}
                style={{ display: 'none' }}
                ref={fileInputRef}
                accept="image/*"
            />
           <div className="upload-instructions">
            <div>Click here to upload</div>
            <div className="upload-icon">+</div>
            <div>{!file ? 'Ajouter une photo pour commencer.' : 'Prêt pour commencer!'}</div>
        </div>
        {file && (
            <div className="photos-preview-container">
                <img src={URL.createObjectURL(file)} alt="preview" className="photo-preview" />
            </div>
              )}
          </div>
      </div>
    </div>
  );
};


const LabeledInput = ({ label, name, type = 'text', value, onChange }) => {
  return (
    <div className="labeled-input">
      <label htmlFor={name}>{label}</label>
      <input
        id={name}
        name={name}
        type={type}
        value={value}
        onChange={onChange}
        className="form-input"
      />
    </div>
  );
};

const PhoneNumberInput = ({ value, onChange }) => {
  return (
    <div className="phone-input">
      <label htmlFor="phone">Numéro de téléphone</label>
      <PhoneInput
        country={'tn'}
        value={value}
        onChange={onChange}
        containerStyle={{ width: '100%' }}
        inputStyle={{ width: '100%' }}
      />
    </div>
  );
};




export default FormFrame;
