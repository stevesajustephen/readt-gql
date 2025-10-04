import React from "react";
import { useParams } from "react-router-dom";
import { useCharacter } from "../hooks/useCharacter";
import "./Character.css";

function Character() {
  const { id } = useParams();
  const { loading, error, data } = useCharacter(id);
  if (loading) return <p>Loading...</p>;
  if (error) return <p>Error : {error.message}</p>;
  return (
    <div className="character_info">
      <>
        <div className="character_item">
          <div>
            <img
              className="image_chara"
              src={data.character.image}
              alt="character_"
            ></img>
          </div>
          <div>
            <h2>{data.character.name}</h2>
            <h4>Episodes</h4>
            {data.character.episode.map((e, i) => (
              <>
                <div>
                  <span style={{ margin: "10px" }}>{e.episode}</span>
                  <span style={{ fontWeight: "bold", margin: "5px" }}>
                    {e.name}
                  </span>
                  <span>{e.created}</span>
                </div>
              </>
            ))}
          </div>
        </div>
      </>
    </div>
  );
}

export default Character;
