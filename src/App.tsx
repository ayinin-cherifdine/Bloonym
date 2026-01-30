import { useState, useEffect } from 'react';
import { Home } from './components/Home';
import { Information } from './components/Information';
import { Experts } from './components/Experts';
import { Shop } from './components/Shop';
import { Auth } from './components/Auth';
import { Logo } from './components/Logo';
import { getCurrentUser, logout } from './utils/storage';

type Page = 'home' | 'information' | 'experts' | 'shop';

function App() {
  const [currentPage, setCurrentPage] = useState<Page>('home');
  const [user, setUser] = useState<string | null>(null);

  useEffect(() => {
    setUser(getCurrentUser());
  }, []);

  const handleLogin = (username: string) => {
    setUser(username);
  };

  const handleLogout = () => {
    logout();
    setUser(null);
    setCurrentPage('home');
  };

  const renderPage = () => {
    switch (currentPage) {
      case 'home':
        return <Home onNavigate={setCurrentPage} />;
      case 'information':
        return <Information user={user} />;
      case 'experts':
        return user ? <Experts username={user} /> : <Auth onLogin={handleLogin} />;
      case 'shop':
        return <Shop />;
      default:
        return <Home onNavigate={setCurrentPage} />;
    }
  };

  return (
    <div className="min-h-screen bg-[#F0F4F7]">
      <nav className="bg-white shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <button
              onClick={() => setCurrentPage('home')}
              className="hover:opacity-80 transition-opacity"
            >
              <Logo />
            </button>
            <div className="flex items-center gap-6">
              <button
                onClick={() => setCurrentPage('information')}
                className="text-gray-700 hover:text-[#0078B8] transition-colors"
              >
                Information
              </button>
              <button
                onClick={() => setCurrentPage('experts')}
                className="text-gray-700 hover:text-[#0078B8] transition-colors"
              >
                Experts
              </button>
              <button
                onClick={() => setCurrentPage('shop')}
                className="text-gray-700 hover:text-[#0078B8] transition-colors"
              >
                Boutique
              </button>
              {user ? (
                <div className="flex items-center gap-3">
                  <span className="text-sm text-gray-600">@{user}</span>
                  <button
                    onClick={handleLogout}
                    className="px-4 py-2 bg-gray-200 text-gray-700 rounded-lg hover:bg-gray-300 transition-colors"
                  >
                    Déconnexion
                  </button>
                </div>
              ) : (
                <button
                  onClick={() => setCurrentPage('experts')}
                  className="px-4 py-2 bg-[#0078B8] text-white rounded-lg hover:bg-[#005fa3] transition-colors"
                >
                  Connexion
                </button>
              )}
            </div>
          </div>
        </div>
      </nav>
      {renderPage()}
    </div>
  );
}

export default App;
