
import React from 'react';

interface LayoutProps {
  children: React.ReactNode;
  onAdminClick?: () => void;
}

const Layout: React.FC<LayoutProps> = ({ children, onAdminClick }) => {
  return (
    <div className="min-h-screen flex flex-col items-center justify-start p-4 md:p-8 bg-slate-50">
      <header className="w-full max-w-4xl flex items-center justify-between mb-8">
        <div className="flex items-center gap-2">
          <div className="bg-sky-600 text-white p-2 rounded-lg shadow-md">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
            </svg>
          </div>
          <h1 className="text-2xl font-bold text-slate-800 tracking-tight">Guindiko</h1>
        </div>
        <div className="text-sm font-medium text-slate-400 hidden sm:block">
          Orientation Scolaire & Professionnelle
        </div>
      </header>
      <main className="w-full max-w-2xl bg-white rounded-3xl shadow-sm border border-slate-200 overflow-hidden transition-all duration-300">
        {children}
      </main>
      <footer className="mt-8 flex flex-col items-center gap-4">
        <button 
          onClick={onAdminClick}
          className="text-slate-400 text-xs hover:text-sky-600 transition-colors font-medium flex items-center gap-1 opacity-60 hover:opacity-100"
        >
          <svg xmlns="http://www.w3.org/2000/svg" className="h-3 w-3" viewBox="0 0 20 20" fill="currentColor">
            <path fillRule="evenodd" d="M5 9V7a5 5 0 0110 0v2a2 2 0 012 2v5a2 2 0 01-2 2H5a2 2 0 01-2-2v-5a2 2 0 012-2zm8-2v2H7V7a3 3 0 016 0z" clipRule="evenodd" />
          </svg>
          Espace Admin
        </button>
        <div className="text-slate-400 text-xs text-center font-light space-y-1">
          <p>© 2026 Guindiko - MVP v1.0 • Accompagnement Personnalisé</p>
          <p className="font-medium opacity-80">Powered by Ktech solutions</p>
        </div>
      </footer>
    </div>
  );
};

export default Layout;
