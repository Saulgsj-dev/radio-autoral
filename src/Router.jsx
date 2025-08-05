// src/Router.jsx
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Home from './pages/Home';
import Profile from './pages/Profile';

const Router = () => {
  return (
    <BrowserRouter>
      <Routes>
        {/* Página inicial */}
        <Route path="/" element={<Home />} />

        {/* Perfil do artista */}
        <Route path="/profile" element={<Profile />} />

        {/* Futuras rotas (exemplos) */}
        {/* <Route path="/post-music" element={<PostMusic />} /> */}
        {/* <Route path="/buy-credits" element={<BuyCredits />} /> */}
      </Routes>
    </BrowserRouter>
  );
};

export default Router;