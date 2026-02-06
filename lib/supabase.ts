
import { createClient } from '@supabase/supabase-js';

// URL du projet (vérifiez que c'est bien votre ID de projet)
const supabaseUrl = 'https://ajqdjsxfvwlbptlfcnjq.supabase.co';

// Accès sécurisé à la clé
const getSupabaseKey = () => {
  try {
    return process.env.SUPABASE_ANON_KEY || 'sb_publishable_kufXyyCnwdb8GPuy4N9zJA_WKNtxjjX';
  } catch (e) {
    return 'sb_publishable_kufXyyCnwdb8GPuy4N9zJA_WKNtxjjX';
  }
};

const supabaseAnonKey = getSupabaseKey();

export const supabase = createClient(supabaseUrl, supabaseAnonKey);

export const isSupabaseConfigured = () => {
  return !!supabaseAnonKey && supabaseAnonKey !== 'MISSING_SUPABASE_KEY';
};
