// src/pages/Home.jsx
import React, { useState, useEffect } from 'react';

const Home = () => {
  const [currentSong] = useState({
    title: "Aplausos",
    artist: "Luna Ribeiro",
    cover: "/img/song-cover.jpg", // você pode colocar uma imagem real depois
  });

  const playedSongs = [
    "Prometi Que ia Esquecer",
    "Só Mais Uma Noite",
    "Chão Frio, Coração Quente",
    "Vontade de Ficar",
    "Antes Que o Sol Se Vá"
  ];

  const upcomingSongs = [
    "Enquanto Ninguém Vê",
    "Dias Que Não Voltam",
    "No Meu Silêncio",
    "Teu Nome na Janela",
    "Inverso de Mim"
  ];

  // Simula o player automático
  useEffect(() => {
    console.log(`Tocando agora: ${currentSong.title} - ${currentSong.artist}`);
  }, [currentSong]);

  return (
    <div className="min-h-screen bg-gray-100">
      {/* Banner Principal */}
      <div
        className="relative h-64 md:h-80 bg-cover bg-center"
        style={{ backgroundImage: "url('/img/banner.png')" }}
      >
        <div className="absolute inset-0 bg-black opacity-60"></div>
        <div className="relative flex flex-col items-center justify-center h-full text-white text-center px-4">
          <h1 className="text-4xl md:text-5xl font-bold mb-2">WEB RÁDIO AUTORAL</h1>
          <p className="text-lg md:text-xl">Som autoral 24h — só artistas independentes</p>
        </div>
      </div>

      {/* Seção de Música Atual */}
      <section className="container mx-auto px-4 py-8">
        <div className="bg-white rounded-lg shadow-lg p-6 flex flex-col md:flex-row items-center gap-6">
          {/* Capa da música */}
          <div className="flex-shrink-0">
            <img
              src={currentSong.cover}
              alt={`Capa de ${currentSong.title}`}
              className="w-32 h-32 md:w-40 md:h-40 object-cover rounded-lg shadow-md"
            />
          </div>

          {/* Informações da música */}
          <div className="flex-1 text-center md:text-left">
            <h2 className="text-2xl md:text-3xl font-bold text-gray-800">{currentSong.title}</h2>
            <p className="text-xl text-gray-600">por {currentSong.artist}</p>

            {/* Player Simples */}
            <div className="mt-4 flex justify-center md:justify-start items-center space-x-4">
              <button className="bg-blue-600 hover:bg-blue-700 text-white p-3 rounded-full transition">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M8 5v14l11-7z" />
                </svg>
              </button>
              <span className="text-sm text-gray-500">Tocando agora</span>
            </div>
          </div>
        </div>
      </section>

      {/* Listas: Já Tocaram / Próximas */}
      <section className="container mx-auto px-4 py-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {/* Já Tocaram */}
          <div>
            <h3 className="text-xl font-semibold text-gray-700 mb-4">🎧 Já Tocaram</h3>
            <ul className="space-y-2">
              {playedSongs.map((song, index) => (
                <li key={index} className="p-3 bg-white rounded shadow hover:bg-gray-50 transition">
                  {song}
                </li>
              ))}
            </ul>
          </div>

          {/* Próximas */}
          <div>
            <h3 className="text-xl font-semibold text-gray-700 mb-4">⏭️ Próximas</h3>
            <ul className="space-y-2">
              {upcomingSongs.map((song, index) => (
                <li key={index} className="p-3 bg-white rounded shadow hover:bg-gray-50 transition">
                  {song}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Texto de Boas-vindas */}
      <section className="container mx-auto px-4 py-10 text-center">
        <h2 className="text-2xl md:text-3xl font-bold text-gray-800 mb-4">SE VOCÊ PROCURA O NOVO, O DIFERENTE, O VERDADEIRO...</h2>
        <p className="text-xl text-blue-700 font-semibold mb-6">BEM-VINDO À W.R.A</p>
        <div className="max-w-3xl mx-auto text-gray-700 space-y-3 text-sm md:text-base leading-relaxed">
          <p>
            AQUI, O SOM VEM DIRETO DA ALMA DOS ARTISTAS INDEPENDENTES.
            NADA DE HITS REPETIDOS OU FÓRMULAS PRONTAS — NA W.R.A VOCÊ OUVE SOM AUTORAL DE VERDADE, FEITO POR TALENTOS QUE AINDA NÃO ESTOURARAM, MAS QUE TÊM MUITO A DIZER.
          </p>
          <p>
            SÓ ARTISTAS NÃO CONHECIDOS. SÓ MÚSICA AUTORAL. SÓ COISA BOA.
            SE VOCÊ QUER FUGIR DA MESMICE, DESCOBRIR VOZES ÚNICAS E APOIAR QUEM ESTÁ COMEÇANDO, ESSA RÁDIO É PRA VOCÊ.
          </p>
          <p className="font-medium">
            DÊ O PLAY, COMPARTILHE E AJUDE A CONSTRUIR UM NOVO CENÁRIO MUSICAL.
            <br />
            <span className="text-lg">W.R.A — PORQUE TODO TALENTO MERECE SER OUVIDO.</span>
          </p>
        </div>
      </section>
    </div>
  );
};

export default Home;