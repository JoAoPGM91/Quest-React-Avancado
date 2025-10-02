import styled from "styled-components";

export const Div = styled.div`
  background-color: ${({ theme }) => theme.pokemonDivBackground};
  color: ${({ theme }) => theme.color};
  border: none;
  border-radius: 10px;
  height: 170px;
  width: 170px;
  text-align: center;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;

  img {
    width: 110%;
    max-width: 110px;
    height: auto;
  }

  p {
    text-transform: capitalize;
    margin-top: 8px;
    font-size: 20px;
    font-weight: bold;
    color: ${({ theme }) => theme.color};
  }
`;

export default Div;
