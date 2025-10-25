import React, { useState, useEffect } from "react";
import "./StarWarsForm.css"; 

function StarWarsForm() {
  const [people, setPeople] = useState([]);
  const [selectedUrl, setSelectedUrl] = useState("");
  const [character, setCharacter] = useState(null);
  const [nickname, setNickname] = useState("");
  const [isFavorite, setIsFavorite] = useState(false);
  const [saved, setSaved] = useState(null);
  const [loading, setLoading] = useState(true);

  // Traer personajes al montar
  useEffect(() => {
    fetch("https://swapi.dev/api/people/?page=1")
      .then(res => res.json())
      .then(data => {
        setPeople(data.results);
        setLoading(false);
      })
      .catch(err => {
        console.error(err);
        setLoading(false);
      });
  }, []);


  useEffect(() => {
    if (!selectedUrl) return;
    setCharacter(null); 
    fetch(selectedUrl)
      .then(res => res.json())
      .then(data => setCharacter(data))
      .catch(err => console.error(err));
  }, [selectedUrl]);

 
  const handleSave = (e) => {
    e.preventDefault();
    if (nickname.length < 2) {
      alert("El apodo debe tener al menos 2 caracteres");
      return;
    }
    setSaved({ ...character, nickname, isFavorite });
  };

  if (loading) return <p className="loading">Cargando personajes...</p>;

  return (
    <div className="container">
      <h1>Ficha Galáctica</h1>

      <select
        value={selectedUrl}
        onChange={(e) => setSelectedUrl(e.target.value)}
        className="select"
      >
        <option value="">-- Selecciona un personaje --</option>
        {people.map((p) => (
          <option key={p.url} value={p.url}>
            {p.name}
          </option>
        ))}
      </select>

      {character && (
        <div className="preview">
          <p><strong>Nombre:</strong> {character.name}</p>
          <p><strong>Altura:</strong> {character.height} cm</p>
          <p><strong>Año de nacimiento:</strong> {character.birth_year}</p>
        </div>
      )}

      <form onSubmit={handleSave} className="form">
        <div className="form-group">
          <label>
            Apodo en tu ficha:
            <input
              type="text"
              value={nickname}
              onChange={(e) => setNickname(e.target.value)}
              className="input"
            />
          </label>
        </div>
        <div className="form-group checkbox-group">
          <label>
            ¿Es tu favorito?
            <input
              type="checkbox"
              checked={isFavorite}
              onChange={(e) => setIsFavorite(e.target.checked)}
              className="checkbox"
            />
          </label>
        </div>
        <button type="submit" className="button">Guardar ficha</button>
      </form>

      {saved && (
        <div className="summary">
          <h2>Ficha Guardada</h2>
          <p><strong>Nombre:</strong> {saved.name}</p>
          <p><strong>Altura:</strong> {saved.height}</p>
          <p><strong>Año de nacimiento:</strong> {saved.birth_year}</p>
          <p><strong>Apodo:</strong> {saved.nickname}</p>
          <p><strong>Favorito:</strong> {saved.isFavorite ? "Sí" : "No"}</p>
        </div>
      )}
    </div>
  );
}

export default StarWarsForm;
