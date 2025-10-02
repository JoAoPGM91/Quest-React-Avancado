import axios from "axios";

export async function getPokemonInfo(idOrName) {
  try {
    const response = await axios.get(`https://pokeapi.co/api/v2/pokemon/${idOrName}`);
    const data = response.data;

    const abilitiesWithDescriptions = await Promise.all(
      data.abilities.map(async (abilityObj) => {
        const abilityRes = await axios.get(abilityObj.ability.url);

        let descriptionEntry =
          abilityRes.data.effect_entries.find(
            (entry) => entry.language.name === "pt"
          ) ||
          abilityRes.data.effect_entries.find(
            (entry) => entry.language.name === "en"
          );

        return {
          name: abilityObj.ability.name,
          description: descriptionEntry
            ? descriptionEntry.effect
            : "Descrição não disponível"
        };
      })
    );

    return {
      name: data.name,
      image: data.sprites.front_default,
      moves: data.moves.map((m) => m.move.name),
      abilities: abilitiesWithDescriptions,
      types: data.types.map((t) => t.type.name)
    };

  } catch (error) {
    console.error("Erro ao buscar Pokémon:", error);
    return null;
  }
}
