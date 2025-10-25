import React, { useEffect, useState } from 'react';
import './CharacterList.css';

function CharacterList({ onSelectCharacter }) {
  const [characters, setCharacters] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch('https://rickandmortyapi.com/api/character')
      .then((res) => res.json())
      .then((data) => {
        setCharacters(data.results);
        setLoading(false);
      });
  }, []);

  if (loading) return <p className="loading">Cargando personajes...</p>;

  return (
    <div className="character-list">
      {characters.map((char) => (
        <div
          key={char.id}
          className="character-card"
          onClick={() => onSelectCharacter(char)}
        >
          <img src={char.image} alt={char.name} />
          <h3>{char.name}</h3>
          <p>{char.species}</p>
          <p className="status">{char.status}</p>
        </div>
      ))}
    </div>
  );
}

export default CharacterList;
