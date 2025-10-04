import React from "react";
import "./CharacterList.css";
import { useCharacters } from "../hooks/useCharacters";
import { Link } from "react-router-dom";

function CharacterList() {
  const { loading, error, data } = useCharacters();
  if (loading) return <p>Loading...</p>;
  if (error) return <p>Error : {error.message}</p>;
  return (
    <div className="character_info">
      {data.characters.results.map((e, i) => (
        <Link to={`/character/${e.id}`}>
          <div className="each_item">
            <img className="image_chara" src={e.image} alt="character_"></img>
            <h2>{e.name}</h2>
          </div>
        </Link>
      ))}
    </div>
  );
}

export default CharacterList;
