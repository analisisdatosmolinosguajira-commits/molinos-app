import { createClient } from '@supabase/supabase-js';

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY;

if (!supabaseUrl || !supabaseAnonKey) {
    console.error(
        '[Supabase] ❌ Faltan variables de entorno:\n' +
        '  VITE_SUPABASE_URL: ' + (supabaseUrl ? '✓' : '✗ FALTANTE') + '\n' +
        '  VITE_SUPABASE_ANON_KEY: ' + (supabaseAnonKey ? '✓' : '✗ FALTANTE') + '\n\n' +
        'En desarrollo: añádelas a .env.local\n' +
        'En Vercel: añádelas en Project Settings → Environment Variables'
    );
}

export const supabase = createClient(
    supabaseUrl || '',
    supabaseAnonKey || ''
);
