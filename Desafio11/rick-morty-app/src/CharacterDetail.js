import React from 'react';
import './CharacterDetail.css';

function CharacterDetail({ character }) {
  return (
    <div className="detail-container">
      <img src={character.image} alt={character.name} className="detail-img" />
      <h2>{character.name}</h2>
      <ul className="detail-list">
        <li><strong>Estado:</strong> {character.status}</li>
        <li><strong>Especie:</strong> {character.species}</li>
        <li><strong>Género:</strong> {character.gender}</li>
        <li><strong>Origen:</strong> {character.origin.name}</li>
        <li><strong>Ubicación:</strong> {character.location.name}</li>
      </ul>
    </div>
  );
}

export default CharacterDetail;
