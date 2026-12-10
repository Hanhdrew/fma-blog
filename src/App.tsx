import "./App.css";
import { Header } from "./components/Header/Header";
import { Ratings } from "./components/Ratings/Ratings";
import { Cards } from "./components/Cards/Cards";

export function App() {
  return (
    <>
      <Header />
      <Ratings />
      <Cards />
    </>
  );
}
