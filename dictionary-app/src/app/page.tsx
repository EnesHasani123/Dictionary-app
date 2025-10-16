"use client";

import React, { useState } from "react";
import SearchBar from "../components/SearchBar";
import Definitions from "../components/Definitions";
import { useLazyQuery } from "@apollo/client/react";
import {
  WORD_DEFINITION_QUERY,
  WordDefinitionData,
  WordDefinitionVars,
} from "../lib/queries";

export default function HomePage() {
  const [word, setWord] = useState("");

  const [fetchWord, { data, loading, error }] = useLazyQuery<
    WordDefinitionData,
    WordDefinitionVars
  >(WORD_DEFINITION_QUERY);

  const handleSearch = () => {
    if (!word.trim()) return;
    fetchWord({ variables: { word: word.trim() } });
  };

  return (
    <main className="min-h-screen bg-gray-100 flex flex-col items-center justify-start p-6">
      <h1 className="text-3xl font-bold text-gray-800 mb-6">Dictionary App</h1>
      <SearchBar word={word} setWord={setWord} onSearch={handleSearch} />
      <div className="mt-6 w-full">
        <Definitions
          data={data?.wordDefinition}
          loading={loading}
          error={error?.message ?? null}
        />
      </div>
    </main>
  );
}
