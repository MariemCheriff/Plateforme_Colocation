import React from 'react';
import PropTypes from 'prop-types';
import { useState } from 'react';
import './PreferencesElements.css';


const PreferencesElements = ({ preferences, setPreferences }) => {
  const sections = [
    {
      title: 'Type de Personnalité',
      items: [
        { icon: '/twemojibooks.svg', label: 'Introverti' },
        { icon: '/twemojipartypopper.svg', label: 'Extraverti' },
        { icon: '/twemojiartistpalette.svg', label: 'Créatif' },
        { icon: '/twemojiherb.svg', label: 'Calme' },
        { icon: '/twemojibustsinsilhouette.svg', label: 'Social' }
      ],
    },
    {
      title: 'Habitudes',
      items: [
        { icon: '/twemojisunrise.svg', label: 'Lève-tôt' },
        { icon: '/twemojicigarette.svg', label: 'Fumeur' },
        { icon: '/twemojiflexedbiceps.svg', label: 'Sportif' },
        { icon: '/twemojipawprints.svg', label: 'Propriétaire d\'animaux' }
      ],
    },
    {
      title: 'Interets',
      items: [
        { icon: '/twemojiopenbook.svg', label: 'Lecture' },
        { icon: '/twemojivideogame.svg', label: 'Jeux vidéo' },
        { icon: '/twemojishallowpanoffood.svg', label: 'Cuisine' },
        { icon: '/twemojiguitar.svg', label: 'Musique' }
      ],
    },
    {
      title: 'Preferences de Vie',
      items: [
        { icon: '/twemojibroccoli.svg', label: 'Végétarien' },
        { icon: '/twemojipartyingface.svg', label: 'Fêtard' },
        { icon: '/twemojihouse.svg', label: 'Casanier' },
        { icon: '/twemojiclinkingbeermugs.svg', label: 'Buveur' }
      ],
    },
  ];
  const handleSelection = (label) => {
    const index = preferences.indexOf(label);
    if (index > -1) {
      // If the preference exists, remove it
      setPreferences(preferences.filter(item => item !== label));
    } else {
      // Otherwise, add the new preference
      setPreferences([...preferences, label]);
    }
  };
  


  return (
    <div className="preferences-layout">
      {sections.map(section => (
        <div className="section" key={section.title}>
          <div className="section-title">{section.title}</div>
          <div className="section-content">
            {section.items.map(item => (
              <div
                key={`${section.title}-${item.label}`}
                className={`button-with-icon ${preferences.includes(item.label) ? 'selected' : ''}`}
                onClick={() => handleSelection(item.label)}
                tabIndex={0}
              >
                <img className="icon-image" src={item.icon} alt={item.label} loading="lazy" />
                <div className="icon-label">{item.label}</div>
              </div>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
};
export default PreferencesElements;