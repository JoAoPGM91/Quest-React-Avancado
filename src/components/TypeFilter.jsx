import { useQuery } from "@tanstack/react-query";
import { getTypes } from "../services/getTypes";
import  Select from './type-filter-style'

const TypeFilter = ({ selectedType, onSelectedType }) => {
  const { data: types, isLoading, isError } = useQuery({
    queryKey: ["types"],
    queryFn: getTypes,
  });

  if (isLoading) return <p>Carregando tipos...</p>;
  if (isError) return <p>Erro ao carregar tipos</p>;

  return (
    <Select value={selectedType} onChange={(e) => onSelectedType(e.target.value)}>
      <option value="all">Todos</option>
      {types?.map((type) => (
        <option key={type.name} value={type.name}>
          {type.name}
        </option>
      ))}
    </Select>
  );
};


export default TypeFilter;