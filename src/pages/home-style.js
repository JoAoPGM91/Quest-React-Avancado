import styled from "styled-components";

export const Main = styled.main`
  min-height: 100vh;
  width: 100%;
`;

export const Section = styled.section`
  display: flex;
  margin-bottom: 50px;
  justify-content: center;
  align-items: center;
  gap: 15px;
  flex-wrap: wrap;
  padding: 10px 20px 0 20px;
  flex: 1; 
`;

export const Button = styled.button`
  position: fixed; 
  bottom: 5px;
  left: 50%;
  transform: translateX(-50%);
  padding: 10px 20px;
  font-size: 18px;
  border-radius: 8px;
  cursor: pointer;
  background-color: ${({ theme }) => theme.loadMoreBackground};
  color: ${({ theme }) => theme.loadMoreColor};
  border: none;

  &:disabled {
    opacity: 0.6;
    cursor: not-allowed;
  }
`;