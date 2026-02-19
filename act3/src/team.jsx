export default function TeamPage({ team }) {
  return (
    <div>
      <h2>mon équipe</h2>

      {team.length === 0 && (
        <p>aucun pokemon dans l'équipe.</p>
      )}

      {team.map((pokemon, index) => (
        <div key={index}>
          <h3>{pokemon.name}</h3>
          <img
            src={pokemon.sprites.front_default}
            alt={pokemon.name}
          />
        </div>
      ))}
    </div>
  );
}
