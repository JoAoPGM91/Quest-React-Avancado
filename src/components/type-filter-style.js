import styled from "styled-components";


const Select = styled.select`
  position: absolute;
  margin-top: -40px;
  margin-left: 70%;
  padding: 10px 14px;
  border-radius: 10px;
  border: 2px solid #ccc;
  background-color: ${({ theme }) => theme.background};
  color: ${({ theme }) => theme.color};
  outline: none;
  cursor: pointer;
  transition: all 0.3s ease;

  &:hover {
    border-color: #ffcc00;
  }

  option {
    background-color: ${({ theme }) => theme.background};
    color: ${({ theme }) => theme.color};
  }
`;

export default Select;