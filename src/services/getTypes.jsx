import axios from "axios";

export async function getTypes() {
  const response = await axios.get("https://pokeapi.co/api/v2/type");
  return response.data.results;
}
