import { gql } from "@apollo/client";

export const WORD_DEFINITION_QUERY = gql`
  query GetWordDefinition($word: String!) {
    wordDefinition(word: $word) {
      word
      phonetics {
        text
        audio
      }
      meanings {
        partOfSpeech
        definitions {
          definition
          example
          synonyms
        }
      }
    }
  }
`;

// Optional: define TypeScript types for better safety
export interface WordDefinitionData {
  wordDefinition: {
    word: string;
    phonetics: {
      text?: string;
      audio?: string;
    }[];
    meanings: {
      partOfSpeech: string;
      definitions: {
        definition: string;
        example?: string;
        synonyms?: string[];
      }[];
    }[];
  };
}

export interface WordDefinitionVars {
  word: string;
}
