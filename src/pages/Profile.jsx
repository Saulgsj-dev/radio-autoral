// src/pages/Profile.jsx
import React, { useState, useEffect } from 'react';
import { auth, db, updateProfile } from '../firebase';
import { doc, getDoc, updateDoc } from 'firebase/firestore';

const Profile = () => {
  const [profile, setProfile] = useState(null);
  const [loading, setLoading] = useState(true);
  const [showEditModal, setShowEditModal] = useState(false);

  // ✅ Estado do formulário DEVE estar no topo
  const [formData, setFormData] = useState({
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

  const user = auth.currentUser;

  useEffect(() => {
    const loadProfile = async () => {
      if (user) {
        const docRef = doc(db, 'profiles', user.uid);
        const docSnap = await getDoc(docRef);
        if (docSnap.exists()) {
          const data = docSnap.data();
          setProfile(data);
          // ✅ Inicializa formData com os dados do perfil
          setFormData(data);
        }
      }
      setLoading(false);
    };
    loadProfile();
  }, [user]);

  const handleEditClick = () => {
    setShowEditModal(true);
  };

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }));
  };

  const handleSave = async () => {
    try {
      const docRef = doc(db, 'profiles', user.uid);
      await updateDoc(docRef, formData);

      if (formData.artistName !== profile.artistName) {
        await updateProfile(user, { displayName: formData.artistName });
      }

      setProfile(formData);
      setShowEditModal(false);
    } catch (error) {
      alert('Erro ao salvar: ' + error.message);
    }
  };

  if (loading) return <p>Carregando perfil...</p>;
  if (!profile) return <p>Perfil não encontrado.</p>;

  return (
    <div className="container mx-auto p-6">
      <div className="flex justify-between items-start mb-6">
        <h1 className="text-3xl font-bold">Perfil: {profile.artistName}</h1>
        <button
          onClick={handleEditClick}
          className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded font-medium transition"
        >
          ✏️ Editar Perfil
        </button>
      </div>

      <div className="bg-white p-6 rounded-lg shadow">
        <h2 className="text-xl font-semibold mb-4">Informações do Artista</h2>
        <p><strong>Tipo:</strong> {profile.type}</p>
        <p><strong>Gênero:</strong> {profile.genre}</p>
        <p><strong>Localização:</strong> {profile.location}</p>
        <p><strong>Ano de início:</strong> {profile.yearStarted}</p>
        {profile.influences && <p><strong>Influências:</strong> {profile.influences}</p>}
        {profile.members && <p><strong>Integrantes:</strong> {profile.members}</p>}

        <h2 className="text-xl font-semibold mt-6 mb-4">Contato</h2>
        {profile.instagram && (
          <p><strong>Instagram:</strong> <a href={profile.instagram} target="_blank" className="text-blue-600 hover:underline">{profile.instagram}</a></p>
        )}
        {profile.youtube && (
          <p><strong>YouTube:</strong> <a href={profile.youtube} target="_blank" className="text-blue-600 hover:underline">{profile.youtube}</a></p>
        )}
        {profile.musicLinks && (
          <p><strong>Músicas:</strong> <a href={profile.musicLinks} target="_blank" className="text-blue-600 hover:underline">Ouvir no Spotify/Apple Music</a></p>
        )}
        <p><strong>Email:</strong> {profile.contactEmail}</p>
        {profile.phone && <p><strong>WhatsApp:</strong> {profile.phone}</p>}
      </div>

      {/* Modal de Edição */}
      {showEditModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-lg shadow-xl max-w-4xl w-full max-h-screen overflow-y-auto">
            <div className="p-6 border-b">
              <h2 className="text-xl font-semibold">Editar Perfil</h2>
            </div>

            <form onSubmit={(e) => { e.preventDefault(); handleSave(); }} className="p-6 space-y-6">
              {/* Informações do Artista */}
              <section className="border-b pb-4">
                <h3 className="font-medium mb-2">👤 Informações do Artista / Banda</h3>
                <div className="grid md:grid-cols-2 gap-4">
                  <div>
                    <label>Nome artístico *</label>
                    <input
                      name="artistName"
                      value={formData.artistName}
                      onChange={handleChange}
                      className="w-full p-2 border rounded"
                      required
                    />
                  </div>
                  <div>
                    <label>Integrantes (se for banda)</label>
                    <input
                      name="members"
                      value={formData.members}
                      onChange={handleChange}
                      className="w-full p-2 border rounded"
                    />
                  </div>
                </div>
                <div className="mt-4">
                  <label>Gênero musical *</label>
                  <input
                    name="genre"
                    value={formData.genre}
                    onChange={handleChange}
                    className="w-full p-2 border rounded"
                    required
                  />
                </div>
                <div className="mt-4">
                  <label>Cidade / Estado / País *</label>
                  <input
                    name="location"
                    value={formData.location}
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
                      value={formData.yearStarted}
                      onChange={handleChange}
                      className="w-full p-2 border rounded"
                      required
                    />
                  </div>
                  <div>
                    <label>Influências</label>
                    <input
                      name="influences"
                      value={formData.influences}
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
                        checked={formData.type === type}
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
                      value={formData.instagram}
                      onChange={handleChange}
                      className="w-full p-2 border rounded"
                      placeholder="https://instagram.com/..."
                    />
                  </div>
                  <div>
                    <label>YouTube</label>
                    <input
                      name="youtube"
                      value={formData.youtube}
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
                    value={formData.musicLinks}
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
                      value={formData.contactEmail}
                      onChange={handleChange}
                      className="w-full p-2 border rounded"
                      required
                    />
                  </div>
                  <div>
                    <label>Telefone / WhatsApp</label>
                    <input
                      name="phone"
                      value={formData.phone}
                      onChange={handleChange}
                      className="w-full p-2 border rounded"
                      placeholder="(11) 99999-9999"
                    />
                  </div>
                </div>
              </section>

              <div className="flex justify-between pt-4">
                <button
                  type="button"
                  onClick={() => setShowEditModal(false)}
                  className="px-4 py-2 text-gray-600 hover:text-gray-800"
                >
                  Cancelar
                </button>
                <button
                  type="submit"
                  className="px-6 py-2 bg-blue-600 text-white rounded hover:bg-blue-700"
                >
                  Salvar Alterações
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default Profile;