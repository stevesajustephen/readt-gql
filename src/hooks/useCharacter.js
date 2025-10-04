import { gql } from "@apollo/client";
import { useQuery } from "@apollo/client/react";

export const useCharacter = (id) => {
  const GET_CHARACTER = gql`
    query GetCharacter($id: ID!) {
      character(id: $id) {
        name
        id
        image
        episode {
          name
          episode
          created
        }
      }
    }
  `;

  return useQuery(GET_CHARACTER, { variables: { id } });
};
