import "./Ratings.css";
import { topCharacters } from "../../data/data";

export function Ratings() {
  return (
    <section id="character-ratings">
      <h4>Top Characters</h4>
      <table>
        <tr>
          <th>Name</th>
          <th>Skillset</th>
          <th>Votes</th>
        </tr>
        {topCharacters.map((character, index) => {
          return (
            <tr
              className={index % 2 === 0 ? "light" : "dark"}
              key={character.name}>
              <td>{character.name}</td>
              <td>{character.skillset}</td>
              <td>{character.votes}</td>
            </tr>
          );
        })}
      </table>
    </section>
  );
}
