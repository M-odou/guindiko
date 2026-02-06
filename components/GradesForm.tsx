
import React, { useState } from 'react';
import { AcademicScores } from '../types';
import { SUBJECTS } from '../constants';

interface GradesFormProps {
  onSubmit: (data: AcademicScores) => void;
  onBack: () => void;
}

const GradesForm: React.FC<GradesFormProps> = ({ onSubmit, onBack }) => {
  const [scores, setScores] = useState<AcademicScores>({
    mathematics: 10,
    french: 10,
    sciences: 10,
    technology: 10,
    languages: 10
  });

  const handleChange = (id: keyof AcademicScores, val: string) => {
    const num = parseFloat(val);
    if (!isNaN(num)) {
      setScores(prev => ({ ...prev, [id]: num }));
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmit(scores);
  };

  return (
    <div className="p-8">
      <div className="flex items-center gap-2 mb-6">
        <button onClick={onBack} className="p-2 hover:bg-slate-100 rounded-full transition-colors text-slate-400 hover:text-sky-600">
          <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
            <path fillRule="evenodd" d="M12.707 5.293a1 1 0 010 1.414L9.414 10l3.293 3.293a1 1 0 01-1.414 1.414l-4-4a1 1 0 010-1.414l4-4a1 1 0 011.414 0z" clipRule="evenodd" />
          </svg>
        </button>
        <h2 className="text-2xl font-bold text-slate-800 tracking-tight">Tes résultats scolaires</h2>
      </div>
      <p className="text-slate-500 mb-8 text-sm leading-relaxed">
        Saisis tes moyennes approximatives du dernier trimestre (sur 20). Ces notes permettent à Guindiko d'affiner ton profil.
      </p>

      <form onSubmit={handleSubmit} className="space-y-4">
        {SUBJECTS.map((subject) => (
          <div key={subject.id} className="flex items-center justify-between gap-4 p-4 bg-slate-50 rounded-2xl border border-slate-100 transition-colors hover:border-sky-100">
            <label className="text-sm font-semibold text-slate-700">{subject.label}</label>
            <div className="flex items-center gap-2">
              <input
                type="number"
                min="0"
                max="20"
                step="0.5"
                value={scores[subject.id as keyof AcademicScores]}
                onChange={(e) => handleChange(subject.id as keyof AcademicScores, e.target.value)}
                className="w-20 p-2 text-center bg-white border border-slate-200 rounded-xl font-bold text-sky-600 outline-none focus:ring-2 focus:ring-sky-500 shadow-sm"
              />
              <span className="text-xs text-slate-400 font-bold uppercase tracking-wider">/ 20</span>
            </div>
          </div>
        ))}

        <div className="pt-6">
          <button
            type="submit"
            className="w-full py-4 bg-sky-600 text-white font-bold rounded-2xl shadow-lg hover:bg-sky-700 transition-all active:scale-95"
          >
            Valider mes notes
          </button>
        </div>
      </form>
    </div>
  );
};

export default GradesForm;
