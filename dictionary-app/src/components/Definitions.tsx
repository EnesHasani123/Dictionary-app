import React from "react";

interface Props {
  data:
    | {
        word: string;
        phonetics: { text?: string; audio?: string }[];
        meanings: {
          partOfSpeech: string;
          definitions: {
            definition: string;
            example?: string;
            synonyms?: string[];
          }[];
        }[];
      }
    | null
    | undefined;
  loading: boolean;
  error: string | null;
}

export default function Definitions({ data, loading, error }: Props) {
  if (loading)
    return <p className="text-blue-600 text-center mt-6">Loading...</p>;
  if (error)
    return (
      <p className="text-red-600 text-center mt-6 font-semibold">
        Error: {error}
      </p>
    );
  if (!data) return null;

  return (
    <div
      className="
        w-full max-w-2xl
        bg-white
        border border-blue-300
        rounded-lg
        shadow-lg
        p-8
        mt-8
        transition-shadow duration-300
        hover:shadow-xl
      "
      role="region"
      aria-labelledby="definitions-heading"
    >
      <h2
        id="definitions-heading"
        className="text-3xl font-extrabold text-gray-900 mb-6"
      >
        Definitions for <span className="text-blue-600">"{data.word}"</span>
      </h2>

      {data.phonetics[0]?.text && (
        <div className="mb-6 text-gray-600 text-lg">
          Phonetic: <span className="italic">{data.phonetics[0].text}</span>
        </div>
      )}

      {data.meanings.map((meaning, idx) => (
        <section key={idx} className="border-t border-gray-200 pt-6">
          <h3 className="text-xl font-semibold capitalize text-gray-700 mb-4">
            {meaning.partOfSpeech}
          </h3>
          <ul className="space-y-4">
            {meaning.definitions.map((def, defIdx) => (
              <li
                key={defIdx}
                className="
                  bg-blue-50
                  p-5
                  rounded-md
                  shadow-sm
                  border
                  border-blue-100
                  hover:bg-blue-100
                  transition-colors duration-200
                "
              >
                <p className="text-gray-900 font-medium">{def.definition}</p>
                {def.example && (
                  <p className="text-sm italic text-blue-700 mt-2">
                    Example: “{def.example}”
                  </p>
                )}
              </li>
            ))}
          </ul>
        </section>
      ))}
    </div>
  );
}
