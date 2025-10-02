import { useState, useEffect } from "react";
import { useParams, Link } from "react-router-dom";
import { getPokemonInfo } from "../services/getPokemonInfo";
import { Div } from './info-style.js'

const Info = () => {
  const { id } = useParams();
  const [pokemon, setPokemon] = useState(null);

  useEffect(() => {
    async function fetchData() {
      const data = await getPokemonInfo(id);
      setPokemon(data);
    }
    fetchData();
  }, [id]);

  if (!pokemon) return <p>Carregando...</p>;

  return (
    <>
      <header>
        
      </header>
      <Div>
        <Link to={"/"}>
          <button>Voltar a Home</button>
        </Link>
        <h1>{pokemon.name}</h1>
        <div>
        <img src={pokemon.image} alt={pokemon.name} />
        </div>
        <h2>Tipos</h2>
        <ul>
          {pokemon.types.map((type) => (
            <li key={type}>{type}</li>
          ))}
        </ul>

        <h2>Habilidades</h2>
        <ul>
          {pokemon.abilities.map((ability) => (
            <li key={ability.name}>
              <strong>{ability.name}</strong>: {ability.description}
            </li>
          ))}
        </ul>

        <h2>Movimentos</h2>
        <ul>
          {pokemon.moves.map((move) => (
            <li key={move}>{move}</li>
          ))}
        </ul>
      </Div>
    </>
  );
};

export default Info;
