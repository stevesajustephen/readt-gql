import { gql } from "@apollo/client";
import { useLazyQuery } from "@apollo/client/react";
import React, { useState } from "react";

const GET_LOCATIONS = gql`
  query GetCharacterLocations($name: String!) {
    characters(filter: { name: $name }) {
      results {
        location {
          id
          name
        }
      }
    }
  }
`;

function Search() {
  const [name, setName] = useState("");

  const [getLocations, { loading, error, data, called }] =
    useLazyQuery(GET_LOCATIONS);

  console.log(data?.characters.results);

  return (
    <div>
      <input type="text" onChange={(e) => setName(e.target.value)} />
      <button onClick={() => getLocations({ variables: { name } })}>
        Search
      </button>

      {loading && <div>loading....</div>}

      {data && (
        <div>
          {data.characters.results.map((element, i) => {
            return <div>{element.location.name} </div>;
          })}
        </div>
      )}
    </div>
  );
}

export default Search;
