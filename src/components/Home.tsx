import { useState } from 'react';
import { BookOpen, MessageCircle, ShoppingBag, Shield, Clock, Heart } from 'lucide-react';
import { PARTNER_ADS } from '../utils/storage';

interface HomeProps {
  onNavigate: (page: 'information' | 'experts' | 'shop') => void;
}

export function Home({ onNavigate }: HomeProps) {
  const [currentAdIndex, setCurrentAdIndex] = useState(0);

  const goToPreviousAd = () => {
    setCurrentAdIndex((prev) => (prev === 0 ? PARTNER_ADS.length - 1 : prev - 1));
  };

  const goToNextAd = () => {
    setCurrentAdIndex((prev) => (prev === PARTNER_ADS.length - 1 ? 0 : prev + 1));
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="text-center mb-16 relative">
        <div className="absolute inset-0 flex items-center justify-center opacity-5">
          <Heart className="w-96 h-96 text-[#0078B8]" />
        </div>
        <h1 className="text-6xl font-bold text-gray-900 mb-4 relative">
          Bienvenue sur <span className="text-[#0078B8] bg-gradient-to-r from-[#0078B8] to-[#00A8E8] bg-clip-text text-transparent">Bloonym</span>
        </h1>
        <p className="text-2xl text-gray-600 max-w-2xl mx-auto mb-6 relative">
          Ta plateforme confidentielle pour tout savoir sur la santé sexuelle
        </p>
        <div className="flex items-center justify-center gap-8 text-sm text-gray-500 relative">
          <div className="flex items-center gap-2">
            <Shield className="w-5 h-5 text-green-500" />
            <span>100% Confidentiel</span>
          </div>
          <div className="flex items-center gap-2">
            <Clock className="w-5 h-5 text-blue-500" />
            <span>Disponible 24/7</span>
          </div>
          <div className="flex items-center gap-2">
            <Heart className="w-5 h-5 text-red-500" />
            <span>Sans jugement</span>
          </div>
        </div>
      </div>

      <div className="grid md:grid-cols-3 gap-8 mb-16">
        <button
          onClick={() => onNavigate('information')}
          className="group bg-gradient-to-br from-blue-50 to-cyan-50 rounded-2xl p-8 shadow-lg hover:shadow-2xl transition-all hover:scale-105 border-2 border-transparent hover:border-[#0078B8] relative overflow-hidden"
        >
          <div className="absolute top-0 right-0 w-32 h-32 bg-[#0078B8] opacity-5 rounded-full -mr-16 -mt-16 group-hover:scale-150 transition-transform"></div>
          <div className="w-16 h-16 bg-gradient-to-br from-[#0078B8] to-[#00A8E8] rounded-2xl flex items-center justify-center mb-6 mx-auto shadow-md group-hover:rotate-6 transition-transform">
            <BookOpen className="w-8 h-8 text-white" />
          </div>
          <h2 className="text-2xl font-bold text-gray-900 mb-3 group-hover:text-[#0078B8] transition-colors">Information</h2>
          <p className="text-gray-600">
            Accède à des articles fiables sur la contraception, les IST, les relations et plus encore
          </p>
        </button>

        <button
          onClick={() => onNavigate('experts')}
          className="group bg-gradient-to-br from-green-50 to-emerald-50 rounded-2xl p-8 shadow-lg hover:shadow-2xl transition-all hover:scale-105 border-2 border-transparent hover:border-green-500 relative overflow-hidden"
        >
          <div className="absolute top-0 right-0 w-32 h-32 bg-green-500 opacity-5 rounded-full -mr-16 -mt-16 group-hover:scale-150 transition-transform"></div>
          <div className="w-16 h-16 bg-gradient-to-br from-green-500 to-emerald-500 rounded-2xl flex items-center justify-center mb-6 mx-auto shadow-md group-hover:rotate-6 transition-transform">
            <MessageCircle className="w-8 h-8 text-white" />
          </div>
          <h2 className="text-2xl font-bold text-gray-900 mb-3 group-hover:text-green-600 transition-colors">Experts</h2>
          <p className="text-gray-600">
            Discute en toute confidentialité avec des professionnels de santé spécialisés
          </p>
        </button>

        <button
          onClick={() => onNavigate('shop')}
          className="group bg-gradient-to-br from-orange-50 to-amber-50 rounded-2xl p-8 shadow-lg hover:shadow-2xl transition-all hover:scale-105 border-2 border-transparent hover:border-orange-500 relative overflow-hidden"
        >
          <div className="absolute top-0 right-0 w-32 h-32 bg-orange-500 opacity-5 rounded-full -mr-16 -mt-16 group-hover:scale-150 transition-transform"></div>
          <div className="w-16 h-16 bg-gradient-to-br from-orange-500 to-amber-500 rounded-2xl flex items-center justify-center mb-6 mx-auto shadow-md group-hover:rotate-6 transition-transform">
            <ShoppingBag className="w-8 h-8 text-white" />
          </div>
          <h2 className="text-2xl font-bold text-gray-900 mb-3 group-hover:text-orange-600 transition-colors">Boutique</h2>
          <p className="text-gray-600">
            Commande des produits en toute discrétion et récupère-les dans nos distributeurs
          </p>
        </button>
      </div>

      <div className="mt-16 bg-gradient-to-br from-gray-50 to-blue-50 rounded-2xl p-10 shadow-lg mb-16 border border-gray-100">
        <h3 className="text-3xl font-bold text-gray-900 mb-8 text-center">Pourquoi Bloonym ?</h3>
        <div className="grid md:grid-cols-3 gap-8">
          <div className="bg-white rounded-xl p-6 shadow-md hover:shadow-lg transition-shadow">
            <div className="w-12 h-12 bg-gradient-to-br from-green-500 to-emerald-500 rounded-lg flex items-center justify-center mb-4">
              <Shield className="w-6 h-6 text-white" />
            </div>
            <h4 className="font-bold text-gray-900 mb-2 text-lg">Confidentiel</h4>
            <p className="text-gray-600 text-sm leading-relaxed">
              Utilise un pseudonyme, tes données restent privées et sécurisées
            </p>
          </div>
          <div className="bg-white rounded-xl p-6 shadow-md hover:shadow-lg transition-shadow">
            <div className="w-12 h-12 bg-gradient-to-br from-[#0078B8] to-[#00A8E8] rounded-lg flex items-center justify-center mb-4">
              <Heart className="w-6 h-6 text-white" />
            </div>
            <h4 className="font-bold text-gray-900 mb-2 text-lg">Fiable</h4>
            <p className="text-gray-600 text-sm leading-relaxed">
              Informations vérifiées par des professionnels de santé certifiés
            </p>
          </div>
          <div className="bg-white rounded-xl p-6 shadow-md hover:shadow-lg transition-shadow">
            <div className="w-12 h-12 bg-gradient-to-br from-orange-500 to-amber-500 rounded-lg flex items-center justify-center mb-4">
              <Clock className="w-6 h-6 text-white" />
            </div>
            <h4 className="font-bold text-gray-900 mb-2 text-lg">Accessible</h4>
            <p className="text-gray-600 text-sm leading-relaxed">
              Disponible 24/7, sans jugement ni barrière, où que tu sois
            </p>
          </div>
        </div>
      </div>

      <div className="bg-white rounded-2xl p-10 shadow-lg border border-gray-100">
        <h3 className="text-3xl font-bold text-gray-900 mb-2 text-center">Nos Partenaires de Confiance</h3>
        <p className="text-gray-500 text-center mb-8">Des marques reconnues pour ta protection</p>
        <div className="relative">
          <div className="grid grid-cols-2 gap-6">
            {PARTNER_ADS.map((ad) => (
              <div
                key={ad.id}
                className="group relative overflow-hidden rounded-2xl shadow-md hover:shadow-2xl transition-all duration-300 cursor-pointer transform hover:-translate-y-2"
                onClick={() => ad.link && window.open(ad.link, '_blank')}
              >
                <img
                  src={ad.image}
                  alt={ad.name}
                  className="w-full h-56 object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent opacity-80 group-hover:opacity-70 transition-opacity"></div>
                <div className="absolute inset-0 flex items-end p-6">
                  <p className="text-white font-bold text-lg">{ad.name}</p>
                </div>
                <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-sm rounded-full px-4 py-2 text-xs font-semibold text-gray-800 opacity-0 group-hover:opacity-100 transition-opacity">
                  En savoir plus
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
