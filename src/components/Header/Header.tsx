import "./Header.css";
import { links } from "../../data/data";

export function Header() {
  return (
    <header className="">
      <h1>Fullmetal Alchemist</h1>
      <nav>
        {links.map((item) => {
          return <li key={item.name}>{item.text}</li>;
        })}
      </nav>
    </header>
  );
}
