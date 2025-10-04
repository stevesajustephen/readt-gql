import { gql } from "@apollo/client";
import { useQuery } from "@apollo/client/react";

export const useCharacters = () => {
  const GET_CHARACTERS = gql`
    query {
      characters {
        results {
          id
          name
          gender
          image
        }
      }
    }
  `;
  return useQuery(GET_CHARACTERS);
};
