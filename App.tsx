import React, { useState } from 'react';
import { FloatingButton } from './components/FloatingButton';
import { ChatWidget } from './components/ChatWidget';

const App: React.FC = () => {
  const [isChatOpen, setIsChatOpen] = useState(false);

  const toggleChat = () => {
    setIsChatOpen(!isChatOpen);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-100 to-slate-200 flex flex-col items-center justify-center p-6">
      
      {/* Background Content (Demo Purpose) */}
      <div className="max-w-2xl w-full text-center space-y-8 animate-fade-in-down">
        <div className="bg-white p-8 rounded-3xl shadow-xl">
            <div className="w-20 h-20 bg-blue-100 rounded-2xl flex items-center justify-center mx-auto mb-6 text-blue-600">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-10 w-10" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 10h.01M12 10h.01M16 10h.01M9 16H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-5l-5 5v-5z" />
                </svg>
            </div>
            <h1 className="text-4xl font-extrabold text-gray-900 mb-4 tracking-tight">
            Bienvenue sur la Démo
            </h1>
            <p className="text-lg text-gray-600 leading-relaxed mb-8">
            Ceci est une page de démonstration pour illustrer l'intégration d'un Chatbot Gemini flottant dans une application React.
            </p>
            <div className="p-4 bg-blue-50 border border-blue-100 rounded-xl text-blue-800 text-sm">
                <p className="font-semibold">Essayez-le !</p>
                Cliquez sur le bouton flottant en bas à droite pour démarrer une conversation avec l'IA.
            </div>
        </div>
      </div>

      {/* Chat Components */}
      <ChatWidget isOpen={isChatOpen} onClose={() => setIsChatOpen(false)} />
      <FloatingButton isOpen={isChatOpen} onClick={toggleChat} />

      {/* Global Animation Styles */}
      <style>{`
        @keyframes fadeInUp {
          from {
            opacity: 0;
            transform: translateY(20px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        @keyframes fadeInDown {
          from {
            opacity: 0;
            transform: translateY(-20px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        .animate-fade-in-up {
          animation: fadeInUp 0.4s ease-out forwards;
        }
        .animate-fade-in-down {
          animation: fadeInDown 0.6s ease-out forwards;
        }
      `}</style>
    </div>
  );
};

export default App;