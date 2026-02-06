
import React, { useState } from 'react';
import { QuizAnswer } from '../types';
import { QUIZ_QUESTIONS } from '../constants';

interface QuizProps {
  onSubmit: (answers: QuizAnswer[]) => void;
  onBack: () => void;
}

const Quiz: React.FC<QuizProps> = ({ onSubmit, onBack }) => {
  const [currentIdx, setCurrentIdx] = useState(0);
  const [answers, setAnswers] = useState<QuizAnswer[]>([]);

  const handleSelect = (value: string) => {
    const questionId = QUIZ_QUESTIONS[currentIdx].id;
    const newAnswers = [...answers.filter(a => a.questionId !== questionId), { questionId, value }];
    setAnswers(newAnswers);

    if (currentIdx < QUIZ_QUESTIONS.length - 1) {
      setTimeout(() => setCurrentIdx(currentIdx + 1), 300);
    } else {
      onSubmit(newAnswers);
    }
  };

  const progress = ((currentIdx + 1) / QUIZ_QUESTIONS.length) * 100;
  const question = QUIZ_QUESTIONS[currentIdx];

  return (
    <div className="p-8">
      <div className="flex items-center justify-between mb-8">
        <button onClick={onBack} className="p-2 hover:bg-slate-100 rounded-full transition-colors text-slate-400 hover:text-sky-600">
          <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
            <path fillRule="evenodd" d="M12.707 5.293a1 1 0 010 1.414L9.414 10l3.293 3.293a1 1 0 01-1.414 1.414l-4-4a1 1 0 010-1.414l4-4a1 1 0 011.414 0z" clipRule="evenodd" />
          </svg>
        </button>
        <div className="flex-1 mx-4">
          <div className="h-2 w-full bg-slate-100 rounded-full overflow-hidden">
            <div 
              className="h-full bg-sky-500 transition-all duration-500 ease-out shadow-[0_0_10px_rgba(14,165,233,0.3)]" 
              style={{ width: `${progress}%` }}
            />
          </div>
        </div>
        <span className="text-[10px] font-bold text-slate-400 uppercase tracking-tighter">{currentIdx + 1}/{QUIZ_QUESTIONS.length}</span>
      </div>

      <div className="min-h-[300px] flex flex-col justify-center">
        <div className="mb-2">
          <span className="px-3 py-1 bg-sky-50 text-sky-600 text-[10px] font-bold rounded-full uppercase tracking-wider border border-sky-100">
            {question.category}
          </span>
        </div>
        <h3 className="text-xl font-bold text-slate-800 mb-8 leading-snug">
          {question.text}
        </h3>

        <div className="space-y-3">
          {question.options.map((opt) => (
            <button
              key={opt.value}
              onClick={() => handleSelect(opt.value)}
              className="w-full p-5 text-left bg-slate-50 border-2 border-slate-100 rounded-2xl hover:border-sky-400 hover:bg-sky-50 transition-all active:scale-[0.98] group shadow-sm"
            >
              <span className="text-slate-700 font-semibold group-hover:text-sky-700 transition-colors">
                {opt.label}
              </span>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Quiz;
