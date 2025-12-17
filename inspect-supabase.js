
const { createClient } = require('@supabase/supabase-js');
require('dotenv').config({ path: '.env.local' });

// Infer URL from the host or user? 
// Host: aws-0-eu-west-3.pooler.supabase.com
// User: postgres.gbdrbwszobfnauapateq -> project ref is gbdrbwszobfnauapateq
const projectRef = 'gbdrbwszobfnauapateq';
const supabaseUrl = `https://${projectRef}.supabase.co`;
const supabaseKey = process.env.POSTGRES_PASSWORD; // The user provided the Anon Key as password

const supabase = createClient(supabaseUrl, supabaseKey);

async function inspect() {
    try {
        // Try to select from a likely table or just list tables?
        // Supabase client doesn't list tables easily without rpc.
        // Let's try to select from 'messages' or 'discussions' or just check if we can connect.
        console.log('Testing Supabase Client connection...');

        // We don't know the table name.
        // But we can try to get the schema?
        // Or just try to fetch from a table that might exist.
        // The user said "discussion thread". Maybe 'discussions' or 'messages'?

        // Try information_schema (unlikely to work with anon key but worth a shot)
        const { data, error } = await supabase
            .from('conversions_whatsapp')
            .select('message')
            .eq('session_id', '33745279284')
            .order('id', { ascending: true });

        if (error) {
            console.log('Error fetching row:', error.message);
        } else {
            console.log('Row data:', data);
            if (data && data.length > 0) {
                console.log('Columns:', Object.keys(data[0]));
            }
        }
    } catch (err) {
        console.error(err);
    }
}

inspect();
