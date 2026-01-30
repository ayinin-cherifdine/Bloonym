import { useState } from 'react';
import { Search, Heart, ArrowLeft } from 'lucide-react';
import { ARTICLES, getFavorites, toggleFavorite, type Article } from '../utils/storage';

interface InformationProps {
  user: string | null;
}

export function Information({ user }: InformationProps) {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('Tous');
  const [selectedArticle, setSelectedArticle] = useState<Article | null>(null);
  const [favorites, setFavorites] = useState<string[]>(user ? getFavorites(user) : []);

  const categories = ['Tous', ...Array.from(new Set(ARTICLES.map(a => a.category)))];

  const filteredArticles = ARTICLES.filter(article => {
    const matchesSearch = article.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         article.content.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = selectedCategory === 'Tous' || article.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  const handleToggleFavorite = (articleId: string) => {
    if (user) {
      toggleFavorite(user, articleId);
      setFavorites(getFavorites(user));
    }
  };

  if (selectedArticle) {
    return (
      <div className="max-w-4xl mx-auto px-4 py-8">
        <button
          onClick={() => setSelectedArticle(null)}
          className="flex items-center gap-2 text-gray-600 hover:text-[#0078B8] mb-6 transition-colors"
        >
          <ArrowLeft className="w-5 h-5" />
          Retour aux articles
        </button>

        <article className="bg-white rounded-2xl shadow-lg p-8">
          <div className="flex items-start justify-between mb-4">
            <div>
              <span className="inline-block px-3 py-1 bg-[#0078B8] bg-opacity-10 text-[#0078B8] text-sm font-semibold rounded-full mb-3">
                {selectedArticle.category}
              </span>
              <h1 className="text-3xl font-bold text-gray-900">
                {selectedArticle.title}
              </h1>
            </div>
            {user && (
              <button
                onClick={() => handleToggleFavorite(selectedArticle.id)}
                className="p-2 hover:bg-gray-100 rounded-full transition-colors"
              >
                <Heart
                  className={`w-6 h-6 ${
                    favorites.includes(selectedArticle.id)
                      ? 'fill-[#0078B8] text-[#0078B8]'
                      : 'text-gray-400'
                  }`}
                />
              </button>
            )}
          </div>

          <div className="prose prose-lg max-w-none">
            <p className="text-gray-700 leading-relaxed whitespace-pre-line">
              {selectedArticle.content}
            </p>
          </div>
        </article>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      <div className="mb-8">
        <h1 className="text-4xl font-bold text-gray-900 mb-4">Information</h1>
        <p className="text-gray-600">Explore des articles fiables sur la santé sexuelle</p>
      </div>

      <div className="mb-6">
        <div className="relative">
          <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
          <input
            type="text"
            placeholder="Rechercher un sujet..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-12 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#FE2DC0] focus:border-transparent outline-none"
          />
        </div>
      </div>

      <div className="flex gap-3 mb-8 overflow-x-auto pb-2">
        {categories.map(category => (
          <button
            key={category}
            onClick={() => setSelectedCategory(category)}
            className={`px-4 py-2 rounded-lg font-medium whitespace-nowrap transition-colors ${
              selectedCategory === category
                ? 'bg-[#0078B8] text-white'
                : 'bg-white text-gray-700 hover:bg-gray-100'
            }`}
          >
            {category}
          </button>
        ))}
      </div>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredArticles.map(article => (
          <div
            key={article.id}
            className="bg-white rounded-xl shadow-md hover:shadow-xl transition-shadow overflow-hidden cursor-pointer"
            onClick={() => setSelectedArticle(article)}
          >
            <div className="p-6">
              <div className="flex items-start justify-between mb-3">
                <span className="inline-block px-3 py-1 bg-[#0078B8] bg-opacity-10 text-[#0078B8] text-xs font-semibold rounded-full">
                  {article.category}
                </span>
                {user && (
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      handleToggleFavorite(article.id);
                    }}
                    className="p-1 hover:bg-gray-100 rounded-full transition-colors"
                  >
                    <Heart
                      className={`w-5 h-5 ${
                        favorites.includes(article.id)
                          ? 'fill-[#0078B8] text-[#0078B8]'
                          : 'text-gray-400'
                      }`}
                    />
                  </button>
                )}
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-2">{article.title}</h3>
              <p className="text-gray-600 text-sm line-clamp-3">{article.summary}</p>
            </div>
          </div>
        ))}
      </div>

      {filteredArticles.length === 0 && (
        <div className="text-center py-12">
          <p className="text-gray-500">Aucun article trouvé pour ta recherche</p>
        </div>
      )}
    </div>
  );
}
