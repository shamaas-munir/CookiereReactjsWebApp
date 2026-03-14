import React, { useState, useEffect } from "react";

const ApiData = () => {
  const [pokemon, setPokemon] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchPokemon = async () => {
      try {
        const response = await fetch("https://pokeapi.co/api/v2/pokemon?limit=10");
        const data = await response.json();

        const pokemonDetails = [];
        for (const poke of data.results) {
          const res = await fetch(poke.url);
          const details = await res.json();
          pokemonDetails.push({
            name: poke.name,
            image: details.sprites.front_default,
          });
        }

        setPokemon(pokemonDetails);
        setLoading(false);
      } catch (error) {
        console.error("Error fetching Pokémon:", error);
        setLoading(false);
      }
    };

    fetchPokemon();
  }, []);

  return (
    <div style={{ marginTop: "120px" }}>
      <h1>Pokémon Gallery</h1>
      {loading ? (
        <p>Loading...</p>
      ) : (
        <div style={{ display: "flex", gap: "20px", flexWrap: "wrap" }}>
          {pokemon.map((poke, index) => (
            <div
              key={index}
              style={{
                border: "1px solid #ccc",
                padding: "10px",
                textAlign: "center",
                width: "120px",
              }}
            >
              <img src={poke.image} alt={poke.name} width="80" />
              <p>{poke.name.toUpperCase()}</p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default ApiData;
