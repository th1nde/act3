import { useState } from "react";

export default function PokemonSearchPage({ addPokemon, error }) {
  const [name, setName] = useState("");
  const [pokemon, setPokemon] = useState(null);
  const [notFound, setNotFound] = useState(false);
  const [loading, setLoading] = useState(false);

  async function searchPokemon() {
    if (!name) return;

    try {
      setLoading(true);
      setNotFound(false);
      setPokemon(null);

      const response = await fetch(
        `https://pokeapi.co/api/v2/pokemon/${name.toLowerCase()}`
      );

      if (!response.ok) throw new Error();

      const data = await response.json();
      setPokemon(data);
    } catch {
      setNotFound(true);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div>
      <h2>recherche pokemon</h2>

      <input
        type="text"
        placeholder="nom ou id"
        value={name}
        onChange={(e) => setName(e.target.value)}
      />

      <button onClick={searchPokemon}>
        rechercher
      </button>

      {loading && <p>chargement...</p>}
      {notFound && <p>pokemon non trouvé</p>}

      {pokemon && (
        <div>
          <h3>{pokemon.name}</h3>
          <img
            src={pokemon.sprites.front_default}
            alt={pokemon.name}
          />
          <p>taille : {pokemon.height}</p>
          <p>poids : {pokemon.weight}</p>

          <button onClick={() => addPokemon(pokemon)}>
            ajouter dans l'equipe
          </button>
        </div>
      )}

      {error && <p style={{ color: "red" }}>{error}</p>}
    </div>
  );
}
