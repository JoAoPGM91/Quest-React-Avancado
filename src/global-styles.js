import { createGlobalStyle } from "styled-components";

const GlobalStyle = createGlobalStyle`
  *{
  padding: 0;
  margin: 0;
  box-sizing: border-box;
  } 

  body{
    background-image: ${({ theme }) => theme?.backgroundImage};
    background-size: cover;
    background-position: center;
    background-repeat: no-repeat;
    background-attachment: fixed;  
    min-height: 100vh; 
    color: ${({ theme }) => theme?.color};
    font-size: 25px;
    transition: background-color 0.3s ease, color 0.3s ease;
    overflow-x: hidden;
  }
`;

export default GlobalStyle;
