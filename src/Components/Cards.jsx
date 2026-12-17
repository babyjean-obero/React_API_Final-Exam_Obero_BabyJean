
function Cards({ data = [] }) {
  return (
    <div className="character-container">
      {data.map((character) => (
        <div className="character-card" key={character.id}>
          <img
            src={character.image}
            alt={character.name}
          />

          <h2>{character.name}</h2>
        </div>
      ))}
    </div>
  );
}

export default Cards;
