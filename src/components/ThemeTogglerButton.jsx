import { useContext } from "react";
import { ThemeContext, themes } from "../contexts/theme-context.jsx";
import styled from "styled-components";

const ToggleButton = styled.button`
margin: 10px 0 0 35px;
  width: 60px;
  height: 30px;
  background: ${({ theme }) => theme.background};
  border: 2px solid ${({ theme }) => theme.color};
  border-radius: 30px;
  position: relative;
  cursor: pointer;
  outline: none;
  padding: 0;
`;

const Knob = styled.div`
  width: 24px;
  height: 24px;
  background: ${({ theme }) => theme.color};
  border-radius: 50%;
  position: absolute;
  top: 2px;
  left: ${({ active }) => (active ? "32px" : "2px")};
  transition: left 0.3s ease;
`;

export const ThemeTogglerButton = () => {
  const { theme, setTheme } = useContext(ThemeContext);

  const isDark = theme === themes.dark;

  return (
    <ToggleButton
      onClick={() => setTheme(isDark ? themes.light : themes.dark)}
    >
      <Knob active={isDark} />
    </ToggleButton>
  );
};