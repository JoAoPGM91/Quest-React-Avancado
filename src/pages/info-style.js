import styled from "styled-components";

export const Div = styled.div`
  padding: 0 80px;
  min-height: 100vh;
  width: 100%;

  button {
    padding: 10px;
    border-radius: 8px;
    cursor: pointer;
    background-color: ${({ theme }) => theme.loadMoreBackground};
    color: ${({ theme }) => theme.loadMoreColor};
    border: none;

    &:disabled {
      opacity: 0.6;
      cursor: not-allowed;
    }
  }

  h1 {
    text-transform: capitalize;
  }

  h1,
  h2 {
    margin: 10px 0;
    background-color: #a9a9a9;
    border-radius: 5px;
    width: fit-content;
  }

  div {
    background-color: ${({ theme }) => theme.pokemonDivBackground};
    border-radius: 10px;
    height: 170px;
    width: 170px;
  }

  img {
    width: 110%;
    max-width: 200px;
    height: auto;
  }

  li {
    text-transform: capitalize;
    margin-bottom: 15px;
    list-style-type: none;
    background-color: #565656;
    border-radius: 5px;
    width: fit-content;
  }
`;
