
import React from 'react';

interface WelcomeProps {
  onStart: () => void;
  onVerify: () => void;
}

const Welcome: React.FC<WelcomeProps> = ({ onStart, onVerify }) => {
  return (
    <div className="p-8 text-center">
      <div className="mb-6 inline-block p-4 bg-sky-50 rounded-full">
        <svg xmlns="http://www.w3.org/2000/svg" className="h-16 w-16 text-sky-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
        </svg>
      </div>
      <h2 className="text-3xl font-bold text-slate-800 mb-4">Ton avenir se prépare maintenant</h2>
      <p className="text-slate-500 mb-8 max-w-md mx-auto leading-relaxed">
        Guindiko analyse ton profil scolaire et tes intérêts pour te proposer une orientation sur-mesure.
      </p>
      
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 mb-10">
        <div className="p-4 bg-slate-50 rounded-2xl border border-slate-100">
          <div className="text-sky-600 font-bold text-lg mb-1">1</div>
          <div className="text-[11px] font-semibold text-slate-500 uppercase tracking-tight">Profil</div>
        </div>
        <div className="p-4 bg-slate-50 rounded-2xl border border-slate-100">
          <div className="text-sky-600 font-bold text-lg mb-1">2</div>
          <div className="text-[11px] font-semibold text-slate-500 uppercase tracking-tight">Analyse</div>
        </div>
        <div className="p-4 bg-slate-50 rounded-2xl border border-slate-100">
          <div className="text-sky-600 font-bold text-lg mb-1">3</div>
          <div className="text-[11px] font-semibold text-slate-500 uppercase tracking-tight">Succès</div>
        </div>
      </div>

      <div className="flex flex-col gap-3">
        <button
          onClick={onStart}
          className="w-full sm:w-auto px-10 py-4 bg-sky-600 text-white font-bold rounded-2xl shadow-lg hover:bg-sky-700 transition-all active:scale-95 flex items-center justify-center gap-2 mx-auto"
        >
          Lancer le test d'orientation
          <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
            <path fillRule="evenodd" d="M10.293 3.293a1 1 0 011.414 0l6 6a1 1 0 010 1.414l-6 6a1 1 0 01-1.414-1.414L14.586 11H3a1 1 0 110-2h11.586l-4.293-4.293a1 1 0 010-1.414z" clipRule="evenodd" />
          </svg>
        </button>
        
        <button
          onClick={onVerify}
          className="text-sky-600 text-sm font-bold hover:underline py-2"
        >
          Déjà passé le test ? Vérifier mes résultats
        </button>
      </div>
    </div>
  );
};

export default Welcome;
