
import React, { useState } from 'react';

interface AdminLoginProps {
  onSuccess: () => void;
  onCancel: () => void;
}

const AdminLogin: React.FC<AdminLoginProps> = ({ onSuccess, onCancel }) => {
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Le code d'accès est configuré sur 'sbk00' comme demandé
    if (password === 'sbk00') {
      onSuccess();
    } else {
      setError('Code d\'accès incorrect');
      setPassword('');
    }
  };

  return (
    <div className="p-12 text-center">
      <div className="mb-6 inline-block p-4 bg-slate-100 rounded-full text-slate-600 shadow-sm border border-slate-200">
        <svg xmlns="http://www.w3.org/2000/svg" className="h-10 w-10" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
        </svg>
      </div>
      <h2 className="text-2xl font-bold text-slate-800 mb-2 tracking-tight">Connexion Admin</h2>
      <p className="text-slate-500 mb-8 text-sm">Veuillez entrer le code d'accès pour gérer Guindiko.</p>
      
      <form onSubmit={handleSubmit} className="max-w-xs mx-auto space-y-4">
        <input
          type="password"
          autoFocus
          value={password}
          onChange={(e) => {
            setPassword(e.target.value);
            setError('');
          }}
          className="w-full p-4 bg-slate-50 border border-slate-200 rounded-2xl focus:ring-2 focus:ring-sky-500 outline-none text-center text-xl tracking-widest font-mono"
          placeholder="••••••••"
        />
        {error && <p className="text-red-500 text-xs font-bold uppercase tracking-widest">{error}</p>}
        
        <div className="flex flex-col gap-3">
          <button
            type="submit"
            className="w-full py-4 bg-slate-800 text-white font-bold rounded-2xl hover:bg-slate-900 transition-all shadow-md active:scale-95"
          >
            Accéder au tableau de bord
          </button>
          <button
            type="button"
            onClick={onCancel}
            className="text-slate-400 text-sm font-bold hover:text-sky-600 transition-colors"
          >
            Retour à l'accueil
          </button>
        </div>
      </form>
    </div>
  );
};

export default AdminLogin;
