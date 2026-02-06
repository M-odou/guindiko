
import React, { useState, useEffect } from 'react';
import { SavedResult } from '../types';
import { supabase } from '../lib/supabase';

interface AdminDashboardProps {
  onViewResult: (result: SavedResult) => void;
  onExit: () => void;
}

const ITEMS_PER_PAGE = 10;

const AdminDashboard: React.FC<AdminDashboardProps> = ({ onViewResult, onExit }) => {
  const [results, setResults] = useState<SavedResult[]>([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [currentPage, setCurrentPage] = useState(1);
  const [loading, setLoading] = useState(true);
  const [totalCount, setTotalCount] = useState(0);

  const fetchResults = async () => {
    setLoading(true);
    let query = supabase
      .from('results')
      .select('*', { count: 'exact' });

    if (searchTerm) {
      // Recherche sur le nom ou le code
      query = query.or(`student_name.ilike.%${searchTerm}%,verification_code.ilike.%${searchTerm}%`);
    }

    const start = (currentPage - 1) * ITEMS_PER_PAGE;
    const end = start + ITEMS_PER_PAGE - 1;

    const { data, count, error } = await query
      .order('created_at', { ascending: false })
      .range(start, end);

    if (error) {
      console.error("Error fetching data:", error);
    } else if (data) {
      const formatted: SavedResult[] = data.map(d => ({
        id: d.id,
        timestamp: new Date(d.created_at).getTime(),
        profile: { name: d.student_name, age: d.age, grade: d.grade },
        scores: d.scores,
        results: d.analysis_results,
        verificationCode: d.verification_code
      }));
      setResults(formatted);
      setTotalCount(count || 0);
    }
    setLoading(false);
  };

  useEffect(() => {
    fetchResults();
  }, [currentPage, searchTerm]);

  const totalPages = Math.ceil(totalCount / ITEMS_PER_PAGE);

  return (
    <div className="p-6 md:p-8">
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-4">
          <button onClick={onExit} className="p-2 hover:bg-slate-100 rounded-full transition-colors">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
              <path fillRule="evenodd" d="M12.707 5.293a1 1 0 010 1.414L9.414 10l3.293 3.293a1 1 0 01-1.414 1.414l-4-4a1 1 0 010-1.414l4-4a1 1 0 011.414 0z" clipRule="evenodd" />
            </svg>
          </button>
          <h2 className="text-xl md:text-2xl font-bold text-slate-800 tracking-tight">Espace Admin</h2>
        </div>
      </div>

      <div className="mb-6">
        <div className="relative">
          <input
            type="text"
            placeholder="Rechercher par nom ou code..."
            value={searchTerm}
            onChange={(e) => {
              setSearchTerm(e.target.value);
              setCurrentPage(1);
            }}
            className="w-full p-4 pl-12 bg-slate-50 border border-slate-200 rounded-2xl focus:ring-2 focus:ring-sky-500 outline-none text-sm transition-all"
          />
          <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
          </svg>
        </div>
      </div>

      {loading ? (
        <div className="py-20 text-center animate-pulse">
          <p className="text-slate-400 font-bold uppercase tracking-widest text-xs">Chargement des données Supabase...</p>
        </div>
      ) : results.length === 0 ? (
        <div className="py-20 text-center">
          <p className="text-slate-400 font-medium">Aucun enregistrement trouvé.</p>
        </div>
      ) : (
        <div className="space-y-3">
          <div className="flex items-center justify-between mb-2">
            <p className="text-xs font-bold text-slate-400 uppercase tracking-widest">
              {totalCount} Résultat(s) au total
            </p>
            {totalPages > 1 && (
              <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">
                Page {currentPage} / {totalPages}
              </p>
            )}
          </div>
          
          <div className="space-y-3 min-h-[400px]">
            {results.map((item) => (
              <div 
                key={item.id}
                className="p-4 bg-slate-50 border border-slate-100 rounded-2xl flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 hover:shadow-md hover:bg-white hover:border-sky-100 transition-all duration-300"
              >
                <div className="flex-1">
                  <div className="flex flex-wrap items-center gap-2 mb-1">
                    <h4 className="font-bold text-slate-800">{item.profile.name}</h4>
                    <span className="px-1.5 py-0.5 bg-slate-200 text-slate-600 text-[9px] font-bold rounded uppercase tracking-wider">
                      {item.profile.grade}
                    </span>
                    <span className="font-mono text-[10px] font-bold text-sky-600 bg-sky-50 px-2 py-0.5 rounded border border-sky-100">
                      {item.verificationCode}
                    </span>
                  </div>
                  <div className="flex items-center gap-3 text-[10px] text-slate-400">
                    <p>{new Date(item.timestamp).toLocaleDateString('fr-FR')}</p>
                    <span>•</span>
                    <p className="font-medium text-slate-500 truncate max-w-[150px]">{item.results.mainTrack}</p>
                  </div>
                </div>
                
                <button 
                  onClick={() => onViewResult(item)}
                  className="w-full sm:w-auto px-4 py-2 bg-white border border-slate-200 text-slate-600 text-[11px] font-bold rounded-xl hover:bg-sky-600 hover:text-white hover:border-sky-600 transition-all shadow-sm flex items-center justify-center gap-2"
                >
                  Détails
                </button>
              </div>
            ))}
          </div>

          {totalPages > 1 && (
            <div className="flex items-center justify-center gap-2 mt-8 pt-4 border-t border-slate-100">
              <button
                disabled={currentPage === 1}
                onClick={() => setCurrentPage(prev => prev - 1)}
                className="p-2 bg-white border border-slate-200 rounded-xl disabled:opacity-30 hover:bg-slate-50"
              >
                Précédent
              </button>
              <button
                disabled={currentPage === totalPages}
                onClick={() => setCurrentPage(prev => prev + 1)}
                className="p-2 bg-white border border-slate-200 rounded-xl disabled:opacity-30 hover:bg-slate-50"
              >
                Suivant
              </button>
            </div>
          )}
        </div>
      )}
    </div>
  );
};

export default AdminDashboard;
