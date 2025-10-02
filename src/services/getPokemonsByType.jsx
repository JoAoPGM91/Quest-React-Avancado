import axios from "axios";

export async function getPokemonsByType(type, offset = 0, limit = 10) {
  const response = await axios.get(`https://pokeapi.co/api/v2/type/${type}`);

  const allPokemons = response.data.pokemon.map((p) => {
    const id = p.pokemon.url.split("/").filter(Boolean).pop();
    return {
      id,
      name: p.pokemon.name,
      image: `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/${id}.png`,
    };
  });

  const paginated = allPokemons.slice(offset, offset + limit);

  return {
    pokemonList: paginated,
    nextOffset:
      offset + limit < allPokemons.length ? offset + limit : undefined,
  };
}
