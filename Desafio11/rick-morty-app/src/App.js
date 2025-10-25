import React, { useState } from 'react';
import './App.css';
import CharacterList from './CharacterList';
import CharacterDetail from './CharacterDetail';

function App() {
  const [selectedCharacter, setSelectedCharacter] = useState(null);

  return (
    <div className="app-container">
      <h1>Rick and Morty App</h1>

      {selectedCharacter ? (
        <div>
          <button className="back-button" onClick={() => setSelectedCharacter(null)}>
            Volver al listado
          </button>
          <CharacterDetail character={selectedCharacter} />
        </div>
      ) : (
        <CharacterList onSelectCharacter={setSelectedCharacter} />
      )}
    </div>
  );
}

export default App;
