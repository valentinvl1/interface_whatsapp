import { createClient } from '@supabase/supabase-js';

const projectRef = 'gbdrbwszobfnauapateq'; // Extracted from user provided info
const supabaseUrl = `https://${projectRef}.supabase.co`;
const supabaseKey = process.env.POSTGRES_PASSWORD!; // Using the provided password (which is an Anon Key)

if (!supabaseKey) {
    console.error('ERROR: POSTGRES_PASSWORD (Supabase Key) is missing!');
} else {
    console.log(`[DEBUG] Supabase Key loaded (starts with): ${supabaseKey.substring(0, 5)}...`);
}

export const supabase = createClient(supabaseUrl, supabaseKey, {
    auth: {
        persistSession: false,
    }
});
