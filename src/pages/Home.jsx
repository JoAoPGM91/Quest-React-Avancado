import { useState, useEffect } from "react";
import PokemonCard from "../components/PokemonCard.jsx";
import { useInfiniteQuery } from "@tanstack/react-query";
import { getPokemons } from "../services/getPokemons.jsx";
import { getPokemonsByType } from "../services/getPokemonsByType.jsx";
import { Main ,Section, Button } from "./home-style.js";
import TypeFilter from "../components/TypeFilter.jsx";

export function Home() {
  const [ selectedType, setSelectedType ] = useState(
    () => localStorage.getItem("selectedType") || "all"
  );

  useEffect(() => {
    localStorage.setItem("selectedType", selectedType);
  }, [selectedType]);

  const {
    data,
    fetchNextPage,
    hasNextPage,
    isFetchingNextPage,
    status,
  } = useInfiniteQuery({
    queryKey: ["pokemons", selectedType],
    queryFn: ({ pageParam = 0}) => 
      selectedType === "all"
    ? getPokemons(pageParam, 10)
    : getPokemonsByType(selectedType, pageParam, 10),
    getNextPageParam: (lastPage) => lastPage?.nextOffset,
  });

  
  const pokemons = data?.pages.flatMap((page) => page.pokemonList) || [];

  return (
    <Main>
      <TypeFilter
      selectedType={selectedType}
      onSelectedType={(type) => setSelectedType(type)}
      />

      {status === "loading" && <p>Carregando...</p>}
      {status === "error" && <p>Erro ao carregar Pokémons</p>}

      <Section>
        <PokemonCard pokemons={pokemons} />
      </Section>
      
        <Button
          onClick={() => fetchNextPage()}
          disabled={!hasNextPage || isFetchingNextPage}
        >
          {isFetchingNextPage
            ? "Carregando mais..."
            : hasNextPage
            ? "Carregar Mais"
            : "Sem mais Pokémons"}
        </Button>
    </Main>
  );
}
