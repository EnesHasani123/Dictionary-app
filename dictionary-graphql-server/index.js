const { ApolloServer, gql } = require("apollo-server");
const fetch = (...args) =>
  import("node-fetch").then(({ default: fetch }) => fetch(...args));

// 1. Define GraphQL schema
const typeDefs = gql`
  type Phonetic {
    text: String
    audio: String
  }

  type Definition {
    definition: String
    example: String
    synonyms: [String]
  }

  type Meaning {
    partOfSpeech: String
    definitions: [Definition]
  }

  type Word {
    word: String
    phonetics: [Phonetic]
    meanings: [Meaning]
  }

  type Query {
    wordDefinition(word: String!): Word
  }
`;

// 2. Define resolvers
const resolvers = {
  Query: {
    wordDefinition: async (_, { word }) => {
      try {
        const res = await fetch(
          `https://api.dictionaryapi.dev/api/v2/entries/en/${word}`
        );
        if (!res.ok) {
          throw new Error("Word not found");
        }
        const data = await res.json();
        return data[0]; // return the first dictionary entry
      } catch (error) {
        throw new Error(error.message);
      }
    },
  },
};

// 3. Create Apollo server
const server = new ApolloServer({ typeDefs, resolvers });

// 4. Start server
server.listen({ port: 4000 }).then(({ url }) => {
  console.log(`🚀 Server ready at ${url}`);
});
