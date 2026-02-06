
import { Question } from './types';

export const GRADES_LIST = [
  "6ème", "5ème", "4ème", "3ème", "Seconde", "Première", "Terminale"
];

export const SUBJECTS = [
  { id: 'mathematics', label: 'Mathématiques' },
  { id: 'french', label: 'Français' },
  { id: 'sciences', label: 'Sciences (SVT/Physique)' },
  { id: 'technology', label: 'Technologie' },
  { id: 'languages', label: 'Langues Vivantes' }
];

export const QUIZ_QUESTIONS: Question[] = [
  {
    id: 1,
    text: "Qu'est-ce qui te passionne le plus pendant ton temps libre ?",
    category: 'Créativité',
    options: [
      { value: 'arts', label: 'Dessiner, créer, imaginer des histoires' },
      { value: 'build', label: 'Démonter des objets, construire des LEGO' },
      { value: 'solve', label: 'Résoudre des énigmes, jouer aux échecs' },
      { value: 'social', label: 'Parler avec des amis, aider les autres' }
    ]
  },
  {
    id: 2,
    text: "Face à un problème difficile, comment réagis-tu ?",
    category: 'Analyse',
    options: [
      { value: 'method', label: 'Je cherche une méthode étape par étape' },
      { value: 'intuition', label: 'Je tente des choses au feeling' },
      { value: 'help', label: 'Je demande l\'avis de quelqu\'un d\'autre' },
      { value: 'ignore', label: 'Je passe à autre chose rapidement' }
    ]
  },
  {
    id: 3,
    text: "Quel type de projet préfères-tu à l'école ?",
    category: 'Communication',
    options: [
      { value: 'exposé', label: 'Faire un exposé devant la classe' },
      { value: 'poster', label: 'Réaliser une affiche créative' },
      { value: 'lab', label: 'Faire une expérience scientifique' },
      { value: 'essay', label: 'Rédiger une longue analyse' }
    ]
  },
  {
    id: 4,
    text: "Aimes-tu travailler avec les nouvelles technologies ?",
    category: 'Technique',
    options: [
      { value: 'very', label: 'J\'adore comprendre comment ça marche' },
      { value: 'some', label: 'Je les utilise juste pour m\'amuser' },
      { value: 'little', label: 'Pas vraiment, je préfère le concret' },
      { value: 'no', label: 'Ça ne m\'intéresse pas du tout' }
    ]
  },
  {
    id: 5,
    text: "Si tu devais sauver le monde, tu choisirais...",
    category: 'Logique',
    options: [
      { value: 'cure', label: 'Inventer un vaccin révolutionnaire' },
      { value: 'peace', label: 'Négocier la paix entre les peuples' },
      { value: 'tech', label: 'Développer une IA pour gérer l\'énergie' },
      { value: 'art', label: 'Inspirer les gens par la beauté' }
    ]
  },
  {
    id: 6,
    text: "Comment te sens-tu dans un groupe ?",
    category: 'Communication',
    options: [
      { value: 'leader', label: 'J\'aime bien diriger et organiser' },
      { value: 'support', label: 'Je préfère aider et écouter' },
      { value: 'independent', label: 'Je préfère faire ma part seul' },
      { value: 'quiet', label: 'Je reste discret' }
    ]
  },
  {
    id: 7,
    text: "Quel est ton rapport aux chiffres ?",
    category: 'Logique',
    options: [
      { value: 'love', label: 'C\'est clair, précis et logique' },
      { value: 'ok', label: 'Ça va tant que c\'est utile' },
      { value: 'hard', label: 'C\'est un peu mystérieux pour moi' },
      { value: 'avoid', label: 'Je les évite au maximum' }
    ]
  },
  {
    id: 8,
    text: "Quel métier t'attire le plus parmi ceux-là ?",
    category: 'Technique',
    options: [
      { value: 'engineer', label: 'Ingénieur en robotique' },
      { value: 'journalist', label: 'Journaliste de terrain' },
      { value: 'architect', label: 'Architecte d\'intérieur' },
      { value: 'doctor', label: 'Médecin chercheur' }
    ]
  },
  {
    id: 9,
    text: "As-tu besoin de voir le résultat concret de ton travail ?",
    category: 'Analyse',
    options: [
      { value: 'essential', label: 'Oui, je dois voir ce que j\'ai fait' },
      { value: 'important', label: 'C\'est mieux, mais l\'idée compte' },
      { value: 'theory', label: 'Non, j\'aime bien la théorie' },
      { value: 'depends', label: 'Ça dépend du sujet' }
    ]
  },
  {
    id: 10,
    text: "Quel est ton style d'apprentissage ?",
    category: 'Analyse',
    options: [
      { value: 'visual', label: 'Je regarde des schémas et vidéos' },
      { value: 'auditory', label: 'J\'écoute attentivement le cours' },
      { value: 'kinesthetic', label: 'Je manipule et je pratique' },
      { value: 'reading', label: 'Je lis des livres et des fiches' }
    ]
  }
];
