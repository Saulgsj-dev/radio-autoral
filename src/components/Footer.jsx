// src/components/Footer.jsx
import React from 'react';
import { Link } from 'react-router-dom';

const Footer = () => {
  return (
    <footer className="bg-gray-800 text-white py-8 mt-12">
      <div className="container mx-auto px-4">
        <div className="flex flex-col md:flex-row justify-between items-center">
          
          {/* Logo e descrição */}
          <div className="mb-6 md:mb-0 text-center md:text-left">
            <h2 className="text-2xl font-bold">W.R.A</h2>
            <p className="text-gray-300 mt-1">Web Rádio Autoral</p>
            <p className="text-sm text-gray-400 mt-2 max-w-xs">
              Som autoral 24h — só artistas independentes, só música verdadeira.
            </p>
          </div>

          {/* Links rápidos */}
          <div className="flex flex-col md:flex-row gap-8 mb-6 md:mb-0 text-center md:text-right">
            <div>
              <h3 className="font-semibold mb-2">Navegação</h3>
              <ul className="space-y-1 text-gray-300">
                <li><Link to="/" className="hover:text-white transition">Início</Link></li>
                <li><Link to="/profile" className="hover:text-white transition">Meu Perfil</Link></li>
                <li><Link to="/post-music" className="hover:text-white transition">Postar Música</Link></li>
                <li><Link to="/buy-credits" className="hover:text-white transition">Comprar Créditos</Link></li>
              </ul>
            </div>

            <div>
              <h3 className="font-semibold mb-2">Legal</h3>
              <ul className="space-y-1 text-gray-300">
                <li><Link to="/terms" className="hover:text-white transition">Termos de Uso</Link></li>
                <li><Link to="/privacy" className="hover:text-white transition">Privacidade</Link></li>
                <li><Link to="/contact" className="hover:text-white transition">Contato</Link></li>
              </ul>
            </div>
          </div>

        </div>

        {/* Direitos autorais */}
        <div className="border-t border-gray-700 pt-4 text-center text-sm text-gray-400">
          &copy; {new Date().getFullYear()} W.R.A - Todos os direitos reservados. 
          <br className="md:hidden" />
          Uma rádio feita por artistas, para artistas.
        </div>
      </div>
    </footer>
  );
};

export default Footer;