import { useState } from 'react';
import { UserCircle } from 'lucide-react';
import { setCurrentUser } from '../utils/storage';

interface AuthProps {
  onLogin: (username: string) => void;
}

export function Auth({ onLogin }: AuthProps) {
  const [username, setUsername] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    if (!username.trim()) {
      setError('Le pseudonyme est requis');
      return;
    }

    if (username.length < 3) {
      setError('Le pseudonyme doit contenir au moins 3 caractères');
      return;
    }

    if (username.length > 20) {
      setError('Le pseudonyme ne peut pas dépasser 20 caractères');
      return;
    }

    setCurrentUser(username.trim());
    onLogin(username.trim());
  };

  return (
    <div className="max-w-md mx-auto px-4 py-16">
      <div className="bg-white rounded-2xl shadow-xl p-8">
        <div className="w-20 h-20 bg-[#0078B8] bg-opacity-10 rounded-full flex items-center justify-center mx-auto mb-6">
          <UserCircle className="w-10 h-10 text-[#0078B8]" />
        </div>

        <h2 className="text-3xl font-bold text-center text-gray-900 mb-2">
          Connexion Anonyme
        </h2>
        <p className="text-center text-gray-600 mb-8">
          Choisis un pseudonyme pour accéder aux experts
        </p>

        <form onSubmit={handleSubmit}>
          <div className="mb-6">
            <label htmlFor="username" className="block text-sm font-medium text-gray-700 mb-2">
              Pseudonyme
            </label>
            <input
              type="text"
              id="username"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              placeholder="Ex: Alex2024"
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#0078B8] focus:border-transparent outline-none transition"
            />
            {error && (
              <p className="mt-2 text-sm text-red-600">{error}</p>
            )}
          </div>

          <button
            type="submit"
            className="w-full bg-[#0078B8] text-white py-3 rounded-lg font-semibold hover:bg-[#0bc1c1] transition-colors"
          >
            Se Connecter
          </button>
        </form>

        <div className="mt-6 p-4 bg-[#F0F4F7] rounded-lg">
          <p className="text-sm text-gray-600 text-center">
            Ton pseudonyme reste confidentiel. Aucun expert ne connaîtra ton identité réelle.
          </p>
        </div>
      </div>
    </div>
  );
}
