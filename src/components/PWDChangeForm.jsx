import "./PWDChangeForm.css";
import React from 'react';

const PWDChangeForm = ({ password, confirmPassword, setPassword, setConfirmPassword }) => {
  return (
    <div className="changer-ton-mot-de-passe-actue-parent">
      <b className="changer-ton-mot">Changer ton mot de passe actuel!</b>
      <input
        className="divrelative"
        placeholder="Nouveau mot de passe"
        type="password"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
      />
      <input
        className="divrelative"
        placeholder="Confirmer le nouveau mot de passe"
        type="password"
        value={confirmPassword}
        onChange={(e) => setConfirmPassword(e.target.value)}
      />
    </div>
  );
};

export default PWDChangeForm;

