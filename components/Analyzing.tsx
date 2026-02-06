
import React, { useEffect, useState } from 'react';

const Analyzing: React.FC = () => {
  const [dots, setDots] = useState('');
  const messages = [
    "Analyse de tes notes...",
    "Exploration de tes centres d'intérêt...",
    "Comparaison avec les filières possibles...",
    "Génération de conseils personnalisés...",
    "Finalisation de ton profil unique..."
  ];
  const [msgIdx, setMsgIdx] = useState(0);

  useEffect(() => {
    const dotInterval = setInterval(() => {
      setDots(prev => (prev.length >= 3 ? '' : prev + '.'));
    }, 500);

    const msgInterval = setInterval(() => {
      setMsgIdx(prev => (prev + 1) % messages.length);
    }, 2500);

    return () => {
      clearInterval(dotInterval);
      clearInterval(msgInterval);
    };
  }, []);

  return (
    <div className="p-16 flex flex-col items-center text-center">
      <div className="relative mb-8">
        <div className="w-24 h-24 border-4 border-slate-100 border-t-sky-600 rounded-full animate-spin"></div>
        <div className="absolute inset-0 flex items-center justify-center">
          <svg xmlns="http://www.w3.org/2000/svg" className="h-10 w-10 text-sky-600 animate-pulse" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
          </svg>
        </div>
      </div>
      <h2 className="text-2xl font-bold text-slate-800 mb-2 tracking-tight">Analyse en cours{dots}</h2>
      <p className="text-slate-500 font-medium animate-pulse">{messages[msgIdx]}</p>
    </div>
  );
};

export default Analyzing;
