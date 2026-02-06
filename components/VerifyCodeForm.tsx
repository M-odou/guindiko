
import React, { useState } from 'react';

interface VerifyCodeFormProps {
  onVerify: (code: string) => void;
  onCancel: () => void;
  loading?: boolean;
}

const VerifyCodeForm: React.FC<VerifyCodeFormProps> = ({ onVerify, onCancel, loading }) => {
  const [code, setCode] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (code.length < 4) {
      setError('Code trop court');
      return;
    }
    onVerify(code.toUpperCase().trim());
  };

  return (
    <div className="p-12 text-center">
      <div className="mb-6 inline-block p-4 bg-sky-50 rounded-full text-sky-600">
        <svg xmlns="http://www.w3.org/2000/svg" className="h-10 w-10" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
        </svg>
      </div>
      <h2 className="text-2xl font-bold text-slate-800 mb-2">Vérifier mon parcours</h2>
      <p className="text-slate-500 mb-8 text-sm">Entrez le code GDK-XXXXXX pour retrouver vos résultats.</p>
      
      <form onSubmit={handleSubmit} className="max-w-xs mx-auto space-y-4">
        <input
          type="text"
          autoFocus
          disabled={loading}
          value={code}
          onChange={(e) => {
            setCode(e.target.value);
            setError('');
          }}
          className="w-full p-4 bg-slate-50 border border-slate-200 rounded-2xl focus:ring-2 focus:ring-sky-500 outline-none text-center text-xl font-mono uppercase"
          placeholder="GDK-XXXXXX"
        />
        {error && <p className="text-red-500 text-xs font-bold">{error}</p>}
        
        <div className="flex flex-col gap-2">
          <button
            type="submit"
            disabled={loading}
            className={`w-full py-4 bg-sky-600 text-white font-bold rounded-2xl shadow-lg transition-all flex items-center justify-center gap-2 ${loading ? 'opacity-50 cursor-not-allowed' : 'hover:bg-sky-700'}`}
          >
            {loading ? (
              <>
                <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                Recherche...
              </>
            ) : 'Afficher mes résultats'}
          </button>
          <button
            type="button"
            onClick={onCancel}
            className="text-slate-400 text-sm font-medium hover:text-slate-600"
          >
            Retour
          </button>
        </div>
      </form>
    </div>
  );
};

export default VerifyCodeForm;
