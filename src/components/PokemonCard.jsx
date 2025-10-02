import { Link } from "react-router-dom";
import Div from './pokemon-card-style.js'

const PokemonCard = ({ pokemons = [] }) => {
  if (!pokemons.length) {
    return <p>Nenhum Pokémon carregado...</p>;
  }

  return (
    <>
      {pokemons.map((pokemon) => (
        pokemon && (
          <Div key={pokemon.id}>
            <Link to={`/pokemon/${pokemon.id || pokemon.name}`}>
              <img src={pokemon.image} alt={pokemon.name} />
            </Link>
            <p>{pokemon.name}</p>
          </Div>
        )
      ))}
    </>
  );
};


export default PokemonCard;
