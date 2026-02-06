
export enum Step {
  Welcome = 'WELCOME',
  Profile = 'PROFILE',
  Grades = 'GRADES',
  Quiz = 'QUIZ',
  Analyzing = 'ANALYZING',
  Dashboard = 'DASHBOARD',
  AdminLogin = 'ADMIN_LOGIN',
  Admin = 'ADMIN',
  VerifyCode = 'VERIFY_CODE'
}

export interface StudentProfile {
  name: string;
  age: number;
  grade: string;
}

export interface AcademicScores {
  mathematics: number;
  french: number;
  sciences: number;
  technology: number;
  languages: number;
}

export interface QuizAnswer {
  questionId: number;
  value: string;
}

export interface OrientationResults {
  mainTrack: string;
  secondaryTrack: string;
  careerSuggestions: string[];
  strengths: string[];
  personalizedAdvice: string;
  verificationCode?: string;
}

export interface SavedResult {
  id: string;
  timestamp: number;
  profile: StudentProfile;
  scores: AcademicScores;
  results: OrientationResults;
  verificationCode: string;
}

export interface Question {
  id: number;
  text: string;
  category: 'Logique' | 'Créativité' | 'Communication' | 'Technique' | 'Analyse';
  options: { value: string; label: string }[];
}
