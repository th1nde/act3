import { useState } from "react";
import PokemonSearchPage from "././pokemonsearch";
import TeamPage from "./team";

function App() {
  const [page, setPage] = useState("search");
  const [team, setTeam] = useState([]);
  const [error, setError] = useState("");

  function addPokemon(pokemon) {
    if (team.length >= 6) {
      setError("6 pokemon max dans l'équipe !");
      return;
    }

    if (team.find(p => p.name === pokemon.name)) {
      setError("pkemon deja dans l'equipe");
      return;
    }

    setTeam([...team, pokemon]);
    setError("");
  }

  return (
    <div style={{ padding: 20 }}>
      <h1>TP pokemon</h1>

      <button onClick={() => setPage("search")}>
        recherche
      </button>

      <button onClick={() => setPage("team")}>
        on équipe
      </button>

      {page === "search" && (
        <PokemonSearchPage
          addPokemon={addPokemon}
          error={error}
        />
      )}

      {page === "team" && (
        <TeamPage team={team} />
      )}
    </div>
  );
}

export default App;
