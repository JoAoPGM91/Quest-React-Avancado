import axios from "axios";

export async function getPokemons(offset = 0, limit = 10) {
  try {
    const response = await axios.get(
      `https://pokeapi.co/api/v2/pokemon?offset=${offset}&limit=${limit}`
    );

    const pokemonList = await Promise.all(
      response.data.results.map(async (pokemon) => {
        const details = await axios.get(pokemon.url);
        return {
          id: details.data.id,
          name: pokemon.name,
          image: details.data.sprites.front_default,
        };
      })
    );

    return {
      pokemonList,
      nextOffset: response.data.next ? offset + limit : undefined,
    };
  } catch (error) {
    console.error("Erro ao buscar pokémons:", error);
    return { pokemonList: [], nextOffset: undefined };
  }
}
