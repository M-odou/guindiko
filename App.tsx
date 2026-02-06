
import React, { useState, useCallback, useEffect } from 'react';
import { Step, StudentProfile, AcademicScores, QuizAnswer, OrientationResults, SavedResult } from './types';
import Layout from './components/Layout';
import Welcome from './components/Welcome';
import ProfileForm from './components/ProfileForm';
import GradesForm from './components/GradesForm';
import Quiz from './components/Quiz';
import Analyzing from './components/Analyzing';
import Dashboard from './components/Dashboard';
import AdminDashboard from './components/AdminDashboard';
import AdminLogin from './components/AdminLogin';
import VerifyCodeForm from './components/VerifyCodeForm';
import { analyzeProfile } from './services/geminiService';
import { supabase, isSupabaseConfigured } from './lib/supabase';

const App: React.FC = () => {
  const [currentStep, setCurrentStep] = useState<Step>(Step.Welcome);
  const [profile, setProfile] = useState<StudentProfile | null>(null);
  const [scores, setScores] = useState<AcademicScores | null>(null);
  const [answers, setAnswers] = useState<QuizAnswer[]>([]);
  const [results, setResults] = useState<OrientationResults | null>(null);
  const [isSyncing, setIsSyncing] = useState(false);

  const generateVerificationCode = () => {
    return 'GDK-' + Math.random().toString(36).substring(2, 8).toUpperCase();
  };

  const saveToSupabase = useCallback(async (p: StudentProfile, s: AcademicScores, r: OrientationResults) => {
    if (!isSupabaseConfigured()) {
      r.verificationCode = "OFFLINE-MODE";
      return;
    }

    const code = generateVerificationCode();
    r.verificationCode = code;

    try {
      const { error } = await supabase
        .from('results')
        .insert([
          {
            student_name: p.name,
            age: p.age,
            grade: p.grade,
            scores: s,
            analysis_results: r,
            verification_code: code
          }
        ]);

      if (error) {
        console.error("Supabase Save Error:", error);
      }
    } catch (e) {
      console.error("Failed to connect to Supabase:", e);
    }
  }, []);

  const startAnalysis = useCallback(async (
    p: StudentProfile,
    s: AcademicScores,
    a: QuizAnswer[]
  ) => {
    setCurrentStep(Step.Analyzing);
    try {
      const res = await analyzeProfile(p, s, a);
      await saveToSupabase(p, s, res);
      setResults(res);
      setCurrentStep(Step.Dashboard);
    } catch (err: any) {
      alert(err.message || "Une erreur est survenue lors de l'analyse.");
      setCurrentStep(Step.Welcome);
    }
  }, [saveToSupabase]);

  const handleProfileSubmit = (data: StudentProfile) => {
    setProfile(data);
    setCurrentStep(Step.Grades);
  };

  const handleGradesSubmit = (data: AcademicScores) => {
    setScores(data);
    setCurrentStep(Step.Quiz);
  };

  const handleQuizSubmit = (data: QuizAnswer[]) => {
    setAnswers(data);
    if (profile && scores) {
      startAnalysis(profile, scores, data);
    }
  };

  const handleRestart = () => {
    setProfile(null);
    setScores(null);
    setAnswers([]);
    setResults(null);
    setCurrentStep(Step.Welcome);
  };

  const handleViewSavedResult = (item: SavedResult) => {
    setProfile(item.profile);
    setScores(item.scores);
    setResults(item.results);
    setCurrentStep(Step.Dashboard);
  };

  const handleVerifyCode = async (code: string) => {
    setIsSyncing(true);
    try {
      const { data, error } = await supabase
        .from('results')
        .select('*')
        .eq('verification_code', code)
        .single();

      setIsSyncing(false);

      if (error || !data) {
        alert("Code introuvable. Veuillez vérifier votre saisie.");
      } else {
        const formattedResult: SavedResult = {
          id: data.id,
          timestamp: new Date(data.created_at).getTime(),
          profile: { name: data.student_name, age: data.age, grade: data.grade },
          scores: data.scores,
          results: data.analysis_results,
          verificationCode: data.verification_code
        };
        handleViewSavedResult(formattedResult);
      }
    } catch (e) {
      setIsSyncing(false);
      alert("Erreur lors de la connexion à la base de données.");
    }
  };

  return (
    <Layout onAdminClick={() => setCurrentStep(Step.AdminLogin)}>
      {currentStep === Step.Welcome && (
        <Welcome 
          onStart={() => setCurrentStep(Step.Profile)} 
          onVerify={() => setCurrentStep(Step.VerifyCode)}
        />
      )}
      
      {currentStep === Step.Profile && (
        <ProfileForm onSubmit={handleProfileSubmit} />
      )}
      
      {currentStep === Step.Grades && (
        <GradesForm 
          onSubmit={handleGradesSubmit} 
          onBack={() => setCurrentStep(Step.Profile)} 
        />
      )}
      
      {currentStep === Step.Quiz && (
        <Quiz 
          onSubmit={handleQuizSubmit} 
          onBack={() => setCurrentStep(Step.Grades)} 
        />
      )}
      
      {currentStep === Step.Analyzing && <Analyzing />}
      
      {currentStep === Step.Dashboard && profile && scores && results && (
        <Dashboard 
          profile={profile} 
          scores={scores} 
          results={results} 
          onRestart={handleRestart} 
        />
      )}

      {currentStep === Step.AdminLogin && (
        <AdminLogin 
          onSuccess={() => setCurrentStep(Step.Admin)}
          onCancel={handleRestart}
        />
      )}

      {currentStep === Step.Admin && (
        <AdminDashboard 
          onViewResult={handleViewSavedResult}
          onExit={handleRestart}
        />
      )}

      {currentStep === Step.VerifyCode && (
        <VerifyCodeForm 
          onVerify={handleVerifyCode}
          onCancel={handleRestart}
          loading={isSyncing}
        />
      )}
    </Layout>
  );
};

export default App;
