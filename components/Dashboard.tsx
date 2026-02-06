
import React, { useState } from 'react';
import { StudentProfile, AcademicScores, OrientationResults } from '../types';
import { Radar, RadarChart, PolarGrid, PolarAngleAxis, ResponsiveContainer } from 'recharts';

interface DashboardProps {
  profile: StudentProfile;
  scores: AcademicScores;
  results: OrientationResults;
  onRestart: () => void;
}

const Dashboard: React.FC<DashboardProps> = ({ profile, scores, results, onRestart }) => {
  const [followUpRequested, setFollowUpRequested] = useState(false);

  const chartData = [
    { subject: 'Maths', A: scores.mathematics },
    { subject: 'Français', A: scores.french },
    { subject: 'Sciences', A: scores.sciences },
    { subject: 'Tech', A: scores.technology },
    { subject: 'Langues', A: scores.languages },
  ];

  const handleFollowUp = () => {
    setFollowUpRequested(true);
    // Dans une version réelle, cela pourrait envoyer un email ou une notification
  };

  return (
    <div className="p-6 md:p-8 space-y-8">
      {/* Verification Code Banner */}
      {results.verificationCode && (
        <div className="bg-slate-900 text-white p-4 rounded-2xl flex flex-col sm:flex-row items-center justify-between gap-4">
          <div>
            <p className="text-[10px] font-bold uppercase tracking-widest text-slate-400">Code de vérification</p>
            <p className="text-lg font-mono font-bold text-sky-400">{results.verificationCode}</p>
          </div>
          <p className="text-[10px] text-slate-400 text-center sm:text-right italic">Notez ce code pour consulter vos résultats plus tard.</p>
        </div>
      )}

      <div className="flex flex-col sm:flex-row items-center gap-6 pb-6 border-b border-slate-100">
        <div className="w-20 h-20 bg-sky-50 rounded-3xl flex items-center justify-center text-sky-600 font-bold text-3xl border border-sky-100 shadow-sm">
          {profile.name[0]}
        </div>
        <div className="text-center sm:text-left">
          <h2 className="text-2xl font-bold text-slate-800">{profile.name}</h2>
          <p className="text-slate-400 text-sm font-medium">Classe : {profile.grade} • {profile.age} ans</p>
        </div>
        <button 
          onClick={onRestart}
          className="sm:ml-auto text-sm font-bold text-sky-600 hover:text-sky-800"
        >
          Nouveau test
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="bg-slate-50 p-6 rounded-3xl border border-slate-100">
          <h3 className="font-bold text-slate-700 mb-4 flex items-center gap-2 text-sm uppercase tracking-tight">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 text-sky-500" viewBox="0 0 20 20" fill="currentColor">
              <path d="M2 11a1 1 0 011-1h2a1 1 0 011 1v5a1 1 0 01-1 1H3a1 1 0 01-1-1v-5zM8 7a1 1 0 011-1h2a1 1 0 011 1v9a1 1 0 01-1 1H9a1 1 0 01-1-1V7zM14 4a1 1 0 011-1h2a1 1 0 011 1v12a1 1 0 01-1 1h-2a1 1 0 01-1-1V4z" />
            </svg>
            Équilibre Scolaire
          </h3>
          <div className="h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <RadarChart cx="50%" cy="50%" outerRadius="80%" data={chartData}>
                <PolarGrid stroke="#cbd5e1" />
                <PolarAngleAxis dataKey="subject" tick={{ fill: '#64748b', fontSize: 10, fontWeight: 600 }} />
                <Radar name="Notes" dataKey="A" stroke="#0284c7" fill="#0ea5e9" fillOpacity={0.5} />
              </RadarChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="bg-slate-50 p-6 rounded-3xl border border-slate-100">
          <h3 className="font-bold text-slate-700 mb-4 flex items-center gap-2 text-sm uppercase tracking-tight">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 text-sky-500" viewBox="0 0 20 20" fill="currentColor">
              <path fillRule="evenodd" d="M11.3 1.046A1 1 0 0112 2v5h4a1 1 0 01.82 1.573l-7 10A1 1 0 018 18v-5H4a1 1 0 01-.82-1.573l7-10a1 1 0 011.12-.38z" clipRule="evenodd" />
            </svg>
            Points Forts Identifiés
          </h3>
          <div className="space-y-2">
            {results.strengths.map((s, i) => (
              <div key={i} className="flex items-center gap-3 p-3 bg-white rounded-xl border border-slate-100 shadow-sm">
                <span className="flex-shrink-0 w-6 h-6 rounded-lg bg-sky-50 text-sky-600 flex items-center justify-center text-[10px] font-bold">
                  {i + 1}
                </span>
                <span className="text-xs text-slate-600 font-semibold">{s}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="bg-sky-600 p-8 rounded-3xl text-white relative overflow-hidden shadow-xl shadow-sky-100">
        <div className="absolute top-0 right-0 p-8 opacity-10 pointer-events-none">
          <svg xmlns="http://www.w3.org/2000/svg" className="h-32 w-32" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
          </svg>
        </div>
        <h3 className="text-lg font-bold mb-6 flex items-center gap-2">
           Orientation Recommandée
        </h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 relative z-10">
          <div className="bg-white/10 backdrop-blur-sm p-5 rounded-2xl border border-white/20">
            <p className="text-[10px] font-bold uppercase tracking-wider opacity-60 mb-1">Voie Principale</p>
            <p className="text-lg font-bold">{results.mainTrack}</p>
          </div>
          <div className="bg-white/10 backdrop-blur-sm p-5 rounded-2xl border border-white/20">
            <p className="text-[10px] font-bold uppercase tracking-wider opacity-60 mb-1">Spécialité / Alternative</p>
            <p className="text-lg font-bold">{results.secondaryTrack}</p>
          </div>
        </div>
      </div>

      <div className="bg-white p-6 rounded-3xl border border-slate-100">
        <h3 className="font-bold text-slate-800 mb-6 text-sm uppercase tracking-tight">Débouchés Professionnels</h3>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          {results.careerSuggestions.map((job, i) => (
            <div key={i} className="p-4 bg-slate-50 border border-slate-100 rounded-2xl flex items-start gap-3">
              <div className="w-8 h-8 bg-sky-100 rounded-lg flex items-center justify-center flex-shrink-0">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 text-sky-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 13.255A23.931 23.931 0 0112 15c-3.183 0-6.22-.62-9-1.745M16 6V4a2 2 0 00-2-2h-4a2 2 0 00-2 2v2m4 6h.01M5 20h14a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                </svg>
              </div>
              <p className="font-bold text-slate-700 text-sm leading-snug">{job}</p>
            </div>
          ))}
        </div>
      </div>

      <div className="p-6 bg-slate-50 rounded-3xl border-l-4 border-sky-500 italic text-slate-600 text-sm leading-relaxed shadow-sm">
        <span className="font-bold block mb-2 not-italic text-sky-700 text-xs uppercase tracking-widest">Conseil Guindiko :</span>
        "{results.personalizedAdvice}"
      </div>

      {/* Besoin d'aller plus loin ? */}
      <div className="mt-12 p-8 bg-white border border-slate-200 rounded-[2.5rem] shadow-sm text-center">
        <h3 className="text-xl font-bold text-slate-800 mb-3">Besoin d'aller plus loin ?</h3>
        <p className="text-slate-500 text-sm mb-6 max-w-md mx-auto">
          Nos conseillers peuvent t'accompagner personnellement pour construire ton projet d'avenir.
        </p>
        
        {followUpRequested ? (
          <div className="p-4 bg-sky-50 border border-sky-100 rounded-2xl text-sky-700 font-bold text-sm flex items-center justify-center gap-2 animate-bounce">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
              <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
            </svg>
            Demande envoyée ! Un conseiller te contactera bientôt.
          </div>
        ) : (
          <button
            onClick={handleFollowUp}
            className="w-full sm:w-auto px-10 py-4 bg-sky-600 text-white font-bold rounded-2xl shadow-lg hover:bg-sky-700 transition-all active:scale-95 flex items-center justify-center gap-2 mx-auto"
          >
            Demander un suivi personnalisé
          </button>
        )}
      </div>
      
      <div className="text-center pb-4 opacity-40">
        <p className="text-[10px] text-slate-500 font-medium">Recommandations basées sur une intelligence artificielle • Document non contractuel</p>
      </div>
    </div>
  );
};

export default Dashboard;
