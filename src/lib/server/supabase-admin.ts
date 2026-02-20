import { createClient } from '@supabase/supabase-js';
import { env } from '$env/dynamic/public';

// Helper to create a client with the user's access token if available
export const getSupabase = (accessToken?: string) => {
    const options = accessToken ? {
        global: {
            headers: {
                Authorization: `Bearer ${accessToken}`
            }
        }
    } : {};
    
    return createClient(env.PUBLIC_SUPABASE_URL!, env.PUBLIC_SUPABASE_ANON_KEY!, options);
};

// For backward compatibility or non-auth requests (like login)
export const supabaseServer = createClient(env.PUBLIC_SUPABASE_URL!, env.PUBLIC_SUPABASE_ANON_KEY!);
