import "./Cards.css";
import { characters } from "../../data/data";

export function Cards() {
  return (
    <section id="character-cards">
      {characters.map((character) => {
        return (
          <div className="card">
            <div className="card-titles">
              <h3>{character.name}</h3>
              {character.nickname && <h4>{character.nickname}</h4>}
            </div>
            <img src={character.image} alt={character.altImage} />
            <p>{character.description}</p>
          </div>
        );
      })}
    </section>
  );
}
