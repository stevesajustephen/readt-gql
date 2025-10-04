import { Route, Routes } from "react-router-dom";
import "./App.css";
import CharacterList from "./pages/CharacterList";
import Character from "./pages/Character";
import Search from "./pages/Search";
import { Link } from "react-router-dom";

function App() {
  return (
    <>
      <h1 className="App">Rick & Morty</h1>
      <div className="App">
        <Link to="/search">
          <h2 style={{ margin: "20px" }}>Search Page</h2>
        </Link>
        <Routes>
          <Route path="/" element={<CharacterList />} />
          <Route path="/search" element={<Search />} />
          <Route path="/character/:id" element={<Character />} />
        </Routes>
      </div>
    </>
  );
}

export default App;
