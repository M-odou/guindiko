
import { createClient } from '@supabase/supabase-js';

const supabaseUrl = 'https://ajqdjsxfvwlbptlfcnjq.supabase.co';

/**
 * Utilisation de la clé fournie par l'utilisateur.
 * Priorité à la variable d'environnement, sinon on utilise la clé directe.
 */
const supabaseAnonKey = process.env.SUPABASE_ANON_KEY || 'sb_publishable_kufXyyCnwdb8GPuy4N9zJA_WKNtxjjX'; 

export const supabase = createClient(supabaseUrl, supabaseAnonKey);

/**
 * Vérifie si la configuration Supabase est valide.
 * Elle est considérée valide si on a la clé par défaut ou une variable d'environnement.
 */
export const isSupabaseConfigured = () => {
  return !!supabaseAnonKey && supabaseAnonKey !== 'MISSING_SUPABASE_KEY';
};
