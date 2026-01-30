import { useState } from 'react';
import { MessageCircle, ArrowLeft, Send } from 'lucide-react';
import { EXPERTS, PRIVATE_EXPERT_ADS, type Expert } from '../utils/storage';

interface ExpertsProps {
  username: string;
}

interface Message {
  sender: 'user' | 'expert';
  text: string;
  time: string;
}

export function Experts({ username }: ExpertsProps) {
  const [selectedDomain, setSelectedDomain] = useState<string>('');
  const [selectedExpert, setSelectedExpert] = useState<Expert | null>(null);
  const [messages, setMessages] = useState<Message[]>([]);
  const [inputMessage, setInputMessage] = useState('');

  const domains = Array.from(new Set(EXPERTS.map(e => e.domain)));
  const filteredExperts = selectedDomain
    ? EXPERTS.filter(e => e.domain === selectedDomain)
    : EXPERTS;

  const handleSendMessage = () => {
    if (!inputMessage.trim() || !selectedExpert) return;

    const newMessage: Message = {
      sender: 'user',
      text: inputMessage,
      time: new Date().toLocaleTimeString('fr-FR', { hour: '2-digit', minute: '2-digit' })
    };

    setMessages([...messages, newMessage]);
    setInputMessage('');

    setTimeout(() => {
      const expertResponse: Message = {
        sender: 'expert',
        text: `Merci pour ta question. En tant que spécialiste en ${selectedExpert.specialty}, je suis là pour t'aider. Peux-tu me donner plus de détails pour que je puisse te conseiller au mieux ?`,
        time: new Date().toLocaleTimeString('fr-FR', { hour: '2-digit', minute: '2-digit' })
      };
      setMessages(prev => [...prev, expertResponse]);
    }, 1000);
  };

  const handleEndSession = () => {
    setSelectedExpert(null);
    setMessages([]);
    setSelectedDomain('');
  };

  if (selectedExpert) {
    return (
      <div className="max-w-4xl mx-auto px-4 py-8">
        <button
          onClick={handleEndSession}
          className="flex items-center gap-2 text-gray-600 hover:text-[#0078B8] mb-6 transition-colors"
        >
          <ArrowLeft className="w-5 h-5" />
          Terminer la session
        </button>

        <div className="bg-white rounded-2xl shadow-lg overflow-hidden">
          <div className="bg-[#0078B8] text-white p-6">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 bg-white bg-opacity-20 rounded-full flex items-center justify-center">
                <MessageCircle className="w-6 h-6" />
              </div>
              <div>
                <h2 className="text-xl font-bold">{selectedExpert.name}</h2>
                <p className="text-sm opacity-90">{selectedExpert.specialty}</p>
              </div>
            </div>
          </div>

          <div className="h-96 overflow-y-auto p-6 space-y-4 bg-[#F0F4F7]">
            {messages.length === 0 && (
              <div className="text-center text-gray-500 py-8">
                <MessageCircle className="w-12 h-12 mx-auto mb-3 text-gray-400" />
                <p>Pose ta question en toute confidentialité</p>
                <p className="text-sm mt-2">Connecté en tant que @{username}</p>
              </div>
            )}
            {messages.map((msg, idx) => (
              <div
                key={idx}
                className={`flex ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}
              >
                <div
                  className={`max-w-xs px-4 py-3 rounded-2xl ${
                    msg.sender === 'user'
                      ? 'bg-[#0078B8] text-white'
                      : 'bg-white text-gray-900'
                  }`}
                >
                  <p className="text-sm">{msg.text}</p>
                  <p className={`text-xs mt-1 ${
                    msg.sender === 'user' ? 'text-white opacity-70' : 'text-gray-500'
                  }`}>
                    {msg.time}
                  </p>
                </div>
              </div>
            ))}
          </div>

          <div className="p-4 bg-white border-t">
            <div className="flex gap-2">
              <input
                type="text"
                value={inputMessage}
                onChange={(e) => setInputMessage(e.target.value)}
                onKeyPress={(e) => e.key === 'Enter' && handleSendMessage()}
                placeholder="Écris ton message..."
                className="flex-1 px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#0078B8] focus:border-transparent outline-none"
              />
              <button
                onClick={handleSendMessage}
                className="px-6 py-3 bg-[#0078B8] text-white rounded-lg hover:bg-[#005fa3] transition-colors"
              >
                <Send className="w-5 h-5" />
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      <div className="bg-white rounded-2xl p-8 shadow-lg mb-8">
        <h2 className="text-2xl font-bold text-gray-900 mb-6">Consultations Privées</h2>
        <div className="grid grid-cols-2 gap-4">
          {PRIVATE_EXPERT_ADS.map((ad) => (
            <div key={ad.id} className="relative overflow-hidden rounded-xl group">
              <img
                src={ad.image}
                alt={ad.name}
                className="w-full h-40 object-cover group-hover:scale-105 transition-transform duration-300 cursor-pointer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent flex flex-col justify-end p-4">
                <p className="text-white font-semibold text-sm">{ad.name}</p>
                <p className="text-white text-xs opacity-80">{ad.specialty}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="mb-8">
        <h1 className="text-4xl font-bold text-gray-900 mb-4">Experts</h1>
        <p className="text-gray-600">Choisis un domaine et un expert pour discuter en toute confidentialité</p>
        <p className="text-sm text-gray-500 mt-2">Connecté en tant que @{username}</p>
      </div>

      <div className="mb-8">
        <h2 className="text-lg font-semibold text-gray-900 mb-4">Domaines de spécialité</h2>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-3">
          {domains.map(domain => (
            <button
              key={domain}
              onClick={() => setSelectedDomain(selectedDomain === domain ? '' : domain)}
              className={`px-4 py-3 rounded-lg font-medium transition-colors ${
                selectedDomain === domain
                  ? 'bg-[#0078B8] text-white'
                  : 'bg-white text-gray-700 hover:bg-gray-100'
              }`}
            >
              {domain}
            </button>
          ))}
        </div>
      </div>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredExperts.map(expert => (
          <div
            key={expert.id}
            className={`bg-white rounded-xl shadow-md p-6 ${
              expert.available ? 'hover:shadow-xl transition-shadow' : 'opacity-60'
            }`}
          >
            <div className="flex items-center gap-3 mb-4">
              <div className="w-12 h-12 bg-[#0078B8] bg-opacity-10 rounded-full flex items-center justify-center">
                <MessageCircle className="w-6 h-6 text-[#0078B8]" />
              </div>
              <div className="flex-1">
                <h3 className="font-bold text-gray-900">{expert.name}</h3>
                <p className="text-sm text-gray-500">{expert.domain}</p>
              </div>
              <div
                className={`w-3 h-3 rounded-full ${
                  expert.available ? 'bg-green-500' : 'bg-gray-400'
                }`}
              />
            </div>
            <p className="text-gray-600 text-sm mb-4">{expert.specialty}</p>
            <button
              onClick={() => expert.available && setSelectedExpert(expert)}
              disabled={!expert.available}
              className={`w-full py-2 rounded-lg font-medium transition-colors ${
                expert.available
                  ? 'bg-[#0078B8] text-white hover:bg-[#005fa3]'
                  : 'bg-gray-200 text-gray-500 cursor-not-allowed'
              }`}
            >
              {expert.available ? 'Discuter' : 'Indisponible'}
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}
