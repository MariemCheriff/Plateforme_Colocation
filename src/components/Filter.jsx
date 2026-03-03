import "./Filter.css";
import React, { useState, useRef } from 'react';

const DropdownFilter = ({ label, options, id, value, onChange }) => (
  <div className="filter-section">
    <b className="filter-title">{label}</b>
    <select id={id} className="filter-dropdown" value={value} onChange={(e) => onChange(id, e.target.value)}>
      {options.map((option, index) => (
        <option key={index} value={option.value}>{option.label}</option>
      ))}
    </select>
  </div>
);

DropdownFilter.defaultProps = {
  options: []
};



const SliderFilter = ({ label, id, min, max, step, value, onChange }) => (
  <div className="filter-section">
    <b className="filter-title">{label}</b>
    <input type="range" id={id} name={id} min={min} max={max} step={step} value={value} onChange={(e) => onChange(id, e.target.value)} />
    <div className="slider-value">{value}</div>
    <div className="slider-labels">
      <span>{min}</span>
      <span>{max}</span>
    </div>
  </div>
);



const Filter = ({ onApplyFilters, filters }) => {
  const [localFilters, setLocalFilters] = useState(filters);
  const [governorate, setGovernorate] = useState('');
  const [delegation, setDelegation] = useState('');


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

const handleChange = (name, value) => {
    setLocalFilters(filters => ({ ...filters, [name]: value }));
};
  
const handleReset = () => {
  setLocalFilters(filters);  
  setGovernorate('');
  setDelegation('');
};

  const handleGovernorateChange = (value) => {
    setGovernorate(value);
    handleChange('governorate', value);
    setDelegation(''); 
    handleChange('delegation', '');
  };

  const handleDelegationChange = (value) => {
    setDelegation(value);
    handleChange('delegation', value);
  };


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

    return (

        <div className="sidebar-container">
            <DropdownFilter
                label="Vous êtes à la recherche"
                options={[
                    { label: "Un colocataire", value: "roommate" },
                    { label: "Un colocataire avec chambre", value: "roommate_with_room" },
                    { label: "Les deux", value: "both" }
                ]}
                id="homeStatus"
                value={localFilters.homeStatus}
                onChange={handleChange}
              />
            <DropdownFilter
                label="Sexe"
                options={[
                  { label: "Masculin", value: "Male" },
                  { label: "Féminin", value: "Female" }
                ]}
                id="gender"
                value={localFilters.gender}
                onChange={handleChange}
              />
            <div className="select-wrapper1">
              <label htmlFor="governorate">Gouvernorat</label>
              <select
                name="governorate"
                id="governorate"
                value={governorate}
                onChange={(e) => handleGovernorateChange(e.target.value)}
                className="select-input1"
              >
                <option value="">Sélectionner le gouvernorat</option>
                {Object.keys(delegations).map(gov => (
                  <option key={gov} value={gov}>{gov}</option>
                ))}
              </select>
            </div>
            <div className="select-wrapper1">
                <label htmlFor="delegation">Délégation</label>
                <select
                  name="delegation"
                  id="delegation"
                  value={delegation}
                  onChange={(e) => handleDelegationChange(e.target.value)}
                  className="select-input1"
                  disabled={!governorate}
                >
                  <option value="">Sélectionner la délégation</option>
                  {governorate && delegations[governorate].map(del => (
                    <option key={del} value={del}>{del}</option>
                  ))}
                </select>
              </div>
            {/* <GovernorateSelection selected={governorate} value={localFilters.governorate} onChange={setGovernorate} /> */}
            {/* <DelegationSelection governorate={governorate} value={localFilters.delegation} selected={delegation} onChange={setDelegation} /> */}
            <SliderFilter
              label="Age"
              id="ageMax"
              min={16}
              max={100}
              step={1}
              value={localFilters.ageMax}
              onChange={handleChange}
            />
             <SliderFilter
                label="Budget"
                id="budgetMax"
                min={100}
                max={5000}
                step={50}
                value={localFilters.budgetMax}
                onChange={handleChange}
              />
            <div className="filter-buttons">
        <button className="filter-button" onClick={() => onApplyFilters(localFilters)}>Filtrer</button>
        <button className="reset-button" onClick={handleReset}>Réinitialiser</button>
      </div>
    </div>
  );
};

export default Filter;
