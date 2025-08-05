// src/components/Header.jsx
import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { auth } from '../firebase';
import { signOut } from 'firebase/auth';
import AuthModal from '../pages/AuthModal'; // ✅ Import correto

const Header = () => {
  const user = auth.currentUser;
  const navigate = useNavigate();
  const [showModal, setShowModal] = useState(false); // ← estado do modal

  const handleLogout = async () => {
    await signOut(auth);
    navigate('/');
  };

  return (
    <>
      <header
  className="text-white p-4 flex justify-between items-center"
  style={{
    backgroundImage: "url('/img/header-bg.png')",
    backgroundSize: "cover",
    backgroundPosition: "center",
    backgroundRepeat: "no-repeat"
  }}
>
        
        <div>
          <Link to="/" className="text-2xl font-bold">W.R.A</Link>
        </div>
        <nav>
          {user ? (
            <div className="flex items-center space-x-6">
              <Link to="/post-music" className="hover:underline">Postar Música</Link>
              <Link to="/profile" className="hover:underline font-semibold">
                {user.displayName || 'Meu Perfil'}
              </Link>
              <button onClick={handleLogout} className="hover:underline">Sair</button>
            </div>
          ) : (
            <div className="flex space-x-6">
              {/* Botão que abre o modal */}
              <button
                onClick={() => setShowModal(true)}
                className="hover:underline font-medium"
              >
                Entrar / Cadastre-se
              </button>
            </div>
          )}
        </nav>
      </header>

      {/* Renderização condicional do modal */}
      {showModal && <AuthModal onClose={() => setShowModal(false)} />}
    </>
  );
};

export default Header;