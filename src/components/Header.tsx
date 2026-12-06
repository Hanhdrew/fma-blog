import type { Links } from "../types/types";

export function Header() {
  const links: Links = [
    { text: "about us", href: "", name: "about" },
    { text: "info", href: "", name: "info" },
    { text: "support us", href: "", name: "support" },
  ];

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
