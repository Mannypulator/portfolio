import { redirect } from '@sveltejs/kit';
import { supabaseServer } from '$lib/server/supabase-admin';
import type { Actions } from './$types';

export const actions: Actions = {
    default: async ({ cookies }) => {
        // Sign out from Supabase
        await supabaseServer.auth.signOut();

        // Clear session cookies
        cookies.delete('sb-access-token', { path: '/' });
        cookies.delete('sb-refresh-token', { path: '/' });

        throw redirect(302, '/admin/login');
    }
};
