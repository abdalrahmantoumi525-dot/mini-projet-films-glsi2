import { BrowserRouter, Routes, Route } from "react-router-dom";
import { MovieProvider } from "./context/MovieProvider";
import Header from "./components/Header";
import Footer from "./components/Footer";
import Home from "./pages/Home";
import Films from "./pages/Films";
import DetailFilm from "./pages/DetailFilm";
import AjouterFilm from "./pages/AjouterFilm";
import ModifierFilm from "./pages/ModifierFilm";
import Favoris from "./pages/Favoris";
import NotFound from "./pages/NotFound";

function App() {
  return (
    <MovieProvider>
      <BrowserRouter>
        <Header />
        <main className="main-content">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/films" element={<Films />} />
            <Route path="/films/ajouter" element={<AjouterFilm />} />
            <Route path="/films/modifier/:id" element={<ModifierFilm />} />
            <Route path="/films/:id" element={<DetailFilm />} />
            <Route path="/favoris" element={<Favoris />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </main>
        <Footer />
      </BrowserRouter>
    </MovieProvider>
  );
}

export default App;