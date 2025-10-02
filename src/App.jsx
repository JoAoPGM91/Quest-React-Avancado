import { BrowserRouter, Routes, Route } from "react-router-dom";
import { Home } from "./pages/Home.jsx";
import Info from "./pages/Info.jsx";
import { ThemeProvider } from "./contexts/theme-context.jsx";
import { ThemeTogglerButton } from "./components/ThemeTogglerButton.jsx";
import { QueryClientProvider, QueryClient } from "@tanstack/react-query";
import GlobalStyle from "./global-styles.js";


function App() {
  const queryClient = new QueryClient();

  return (
    <QueryClientProvider client={queryClient}>
      <BrowserRouter>
        <ThemeProvider>
          <GlobalStyle />
          <ThemeTogglerButton />
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/pokemon/:id" element={<Info />} />
            <Route path="*" element={<h1>Página não encontrada</h1>} />
          </Routes>
        </ThemeProvider>
      </BrowserRouter>
    </QueryClientProvider>
  );
}

export default App;
