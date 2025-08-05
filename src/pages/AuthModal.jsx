// src/pages/AuthModal.jsx
import React, { useState } from 'react';
import { auth, db, updateProfile } from '../firebase';
import { signInWithEmailAndPassword, createUserWithEmailAndPassword } from 'firebase/auth';
import { doc, setDoc } from 'firebase/firestore';
import { useNavigate } from 'react-router-dom';

const AuthModal = ({ onClose }) => {
  const [tab, setTab] = useState('login');
  const [loginData, setLoginData] = useState({ email: '', password: '' });
  const [registerData, setRegisterData] = useState({
    email: '',
    password: '',
    confirmPassword: '',
    artistName: '',
    members: '',
    genre: '',
    location: '',
    yearStarted: '',
    influences: '',
    type: 'solo',
    instagram: '',
    youtube: '',
    musicLinks: '',
    contactEmail: '',
    phone: '',
    isPublic: true,
    agreeTerms: false
  });
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();
    setError('');
    try {
      await signInWithEmailAndPassword(auth, loginData.email, loginData.password);
      onClose();
      navigate('/profile');
    } catch (err) {
      setError(err.message);
    }
  };

  const handleRegister = async (e) => {
    e.preventDefault();
    setError('');

    if (registerData.password !== registerData.confirmPassword) {
      setError('As senhas não coincidem');
      return;
    }
    if (!registerData.agreeTerms) {
      setError('Você precisa aceitar os termos.');
      return;
    }
    if (!registerData.artistName || !registerData.genre || !registerData.location || !registerData.yearStarted || !registerData.contactEmail) {
      setError('Preencha todos os campos obrigatórios.');
      return;
    }

    try {
      const userCredential = await createUserWithEmailAndPassword(
        auth,
        registerData.email,
        registerData.password
      );
      const user = userCredential.user;

      await updateProfile(user, { displayName: registerData.artistName });

      await setDoc(doc(db, 'profiles', user.uid), {
        ...registerData,
        userId: user.uid,
        credits: 5,
        createdAt: new Date()
      });

      onClose();
      navigate('/profile');
    } catch (err) {
      setError(err.message);
    }
  };

  const handleChange = (e, isLogin = false) => {
    const { name, value, type, checked } = e.target;
    const target = isLogin ? setLoginData : setRegisterData;
    const data = isLogin ? loginData : registerData;
    target({
      ...data,
      [name]: type === 'checkbox' ? checked : value
    });
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-lg shadow-xl max-w-4xl w-full max-h-screen overflow-y-auto">
        <div className="flex border-b">
          <button
            className={`px-6 py-3 font-semibold ${tab === 'login' ? 'border-b-2 border-blue-600' : 'text-gray-500'}`}
            onClick={() => setTab('login')}
          >
            Entrar
          </button>
          <button
            className={`px-6 py-3 font-semibold ${tab === 'register' ? 'border-b-2 border-blue-600' : 'text-gray-500'}`}
            onClick={() => setTab('register')}
          >
            Criar Perfil
          </button>
        </div>

        {tab === 'login' ? (
          <form onSubmit={handleLogin} className="p-6 space-y-4">
            <h2 className="text-xl font-semibold">Entrar na sua conta</h2>
            {error && <p className="text-red-500 text-sm">{error}</p>}
            <div>
              <label>Email</label>
              <input
                name="email"
                type="email"
                value={loginData.email}
                onChange={(e) => handleChange(e, true)}
                className="w-full p-2 border rounded"
                required
              />
            </div>
            <div>
              <label>Senha</label>
              <input
                name="password"
                type="password"
                value={loginData.password}
                onChange={(e) => handleChange(e, true)}
                className="w-full p-2 border rounded"
                required
              />
            </div>
            <div className="flex justify-between">
              <button type="button" onClick={onClose} className="px-4 py-2 text-gray-600">
                Cancelar
              </button>
              <button type="submit" className="px-6 py-2 bg-blue-600 text-white rounded">
                Entrar
              </button>
            </div>
          </form>
        ) : (
          <form onSubmit={handleRegister} className="p-6 space-y-6">
            <h2 className="text-xl font-semibold">Crie seu Perfil na W.R.A</h2>
            {error && <p className="text-red-500 text-sm">{error}</p>}
            {/* Dados de Login */}
            <section className="border-b pb-4">
              <h3 className="font-medium mb-2">🔐 Dados de Acesso</h3>
              <div className="grid md:grid-cols-2 gap-4">
                <div>
                  <label>Email *</label>
                  <input
                    name="email"
                    type="email"
                    value={registerData.email}
                    onChange={handleChange}
                    className="w-full p-2 border rounded"
                    required
                  />
                </div>
                <div>
                  <label>Senha *</label>
                  <input
                    name="password"
                    type="password"
                    value={registerData.password}
                    onChange={handleChange}
                    className="w-full p-2 border rounded"
                    placeholder="Mín. 6 caracteres"
                    required
                  />
                </div>
                <div>
                  <label>Confirmar Senha *</label>
                  <input
                    name="confirmPassword"
                    type="password"
                    value={registerData.confirmPassword}
                    onChange={handleChange}
                    className="w-full p-2 border rounded"
                    required
                  />
                </div>
              </div>
            </section>

            {/* Informações do Artista */}
            <section className="border-b pb-4">
              <h3 className="font-medium mb-2">👤 Informações do Artista / Banda</h3>
              <div className="grid md:grid-cols-2 gap-4">
                <div>
                  <label>Nome artístico *</label>
                  <input
                    name="artistName"
                    value={registerData.artistName}
                    onChange={handleChange}
                    className="w-full p-2 border rounded"
                    required
                  />
                </div>
                <div>
                  <label>Integrantes (se for banda)</label>
                  <input
                    name="members"
                    value={registerData.members}
                    onChange={handleChange}
                    className="w-full p-2 border rounded"
                  />
                </div>
              </div>
              <div className="mt-4">
                <label>Gênero musical *</label>
                <input
                  name="genre"
                  value={registerData.genre}
                  onChange={handleChange}
                  className="w-full p-2 border rounded"
                  required
                />
              </div>
              <div className="mt-4">
                <label>Cidade / Estado / País *</label>
                <input
                  name="location"
                  value={registerData.location}
                  onChange={handleChange}
                  className="w-full p-2 border rounded"
                  placeholder="Ex: São Paulo, SP, Brasil"
                  required
                />
              </div>
              <div className="grid md:grid-cols-2 gap-4 mt-4">
                <div>
                  <label>Ano de início *</label>
                  <input
                    name="yearStarted"
                    type="number"
                    value={registerData.yearStarted}
                    onChange={handleChange}
                    className="w-full p-2 border rounded"
                    required
                  />
                </div>
                <div>
                  <label>Influências</label>
                  <input
                    name="influences"
                    value={registerData.influences}
                    onChange={handleChange}
                    className="w-full p-2 border rounded"
                  />
                </div>
              </div>
            </section>

            {/* Tipo de projeto */}
            <section className="border-b pb-4">
              <h3 className="font-medium mb-2">🎶 Sobre o Projeto Musical</h3>
              <div className="flex flex-wrap gap-4">
                {['solo', 'dupla', 'trio', 'quarteto', 'grupo', 'banda'].map((type) => (
                  <label key={type} className="flex items-center space-x-2">
                    <input
                      type="radio"
                      name="type"
                      value={type}
                      checked={registerData.type === type}
                      onChange={handleChange}
                    />
                    <span className="capitalize">{type}</span>
                  </label>
                ))}
              </div>
            </section>

            {/* Redes sociais */}
            <section className="border-b pb-4">
              <h3 className="font-medium mb-2">🌐 Redes Sociais e Contato</h3>
              <div className="grid md:grid-cols-2 gap-4">
                <div>
                  <label>Instagram</label>
                  <input
                    name="instagram"
                    value={registerData.instagram}
                    onChange={handleChange}
                    className="w-full p-2 border rounded"
                    placeholder="https://instagram.com/..."
                  />
                </div>
                <div>
                  <label>YouTube</label>
                  <input
                    name="youtube"
                    value={registerData.youtube}
                    onChange={handleChange}
                    className="w-full p-2 border rounded"
                    placeholder="https://youtube.com/c/..."
                  />
                </div>
              </div>
              <div className="mt-4">
                <label>Spotify / Deezer / Apple Music</label>
                <input
                  name="musicLinks"
                  value={registerData.musicLinks}
                  onChange={handleChange}
                  className="w-full p-2 border rounded"
                  placeholder="https://open.spotify.com/..."
                />
              </div>
              <div className="grid md:grid-cols-2 gap-4 mt-4">
                <div>
                  <label>E-mail de contato *</label>
                  <input
                    name="contactEmail"
                    type="email"
                    value={registerData.contactEmail}
                    onChange={handleChange}
                    className="w-full p-2 border rounded"
                    required
                  />
                </div>
                <div>
                  <label>Telefone / WhatsApp</label>
                  <input
                    name="phone"
                    value={registerData.phone}
                    onChange={handleChange}
                    className="w-full p-2 border rounded"
                    placeholder="(11) 99999-9999"
                  />
                </div>
              </div>
            </section>

            {/* Termos */}
            <section>
              <h3 className="font-medium mb-2">📄 Termos e Condições</h3>
              <label className="flex items-start space-x-2">
                <input
                  type="checkbox"
                  name="agreeTerms"
                  checked={registerData.agreeTerms}
                  onChange={handleChange}
                  required
                />
                <span>
                  Declaro que sou o autor ou tenho permissão legal para compartilhar e divulgar as músicas enviadas.
                </span>
              </label>
              <label className="flex items-start space-x-2 mt-2">
                <input type="checkbox" checked disabled />
                <span>
                  Autorizo a rádio W.R.A a tocar minha música e exibir meu perfil público.
                </span>
              </label>
            </section>

            <div className="flex justify-between">
              <button type="button" onClick={onClose} className="px-4 py-2 text-gray-600">
                Cancelar
              </button>
              <button type="submit" className="px-8 py-2 bg-blue-600 text-white rounded">
                Criar Perfil
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
};

export default AuthModal;