import { fail, redirect } from '@sveltejs/kit';
import { supabaseServer } from '$lib/server/supabase-admin';
import type { Actions, PageServerLoad } from './$types';

export const load: PageServerLoad = async ({ locals }) => {
	// If already logged in, redirect to dashboard
    // Note: locals.user will be populated by hooks.server.ts
	if (locals.user) {
		throw redirect(302, '/admin');
	}
};

export const actions: Actions = {
	default: async ({ request, cookies }) => {
		const data = await request.formData();
		const email = data.get('username') as string; // Reusing username field as email for now, or should update form?
        const password = data.get('password') as string;

		if (!email || !password) {
			return fail(400, { missing: true });
		}

        // Sign in with Supabase
        const { data: authData, error } = await supabaseServer.auth.signInWithPassword({
            email,
            password
        });

		if (error) {
            console.error('Supabase Auth Error:', error.message);
			return fail(400, { incorrect: true, message: error.message });
		}

        // Set session cookie
        const { session } = authData;
        
        cookies.set('sb-access-token', session.access_token, {
            path: '/',
            httpOnly: true,
            sameSite: 'lax',
            secure: process.env.NODE_ENV === 'production',
            maxAge: session.expires_in
        });
        
        cookies.set('sb-refresh-token', session.refresh_token, {
             path: '/',
             httpOnly: true,
             sameSite: 'lax',
             secure: process.env.NODE_ENV === 'production',
             maxAge: 60 * 60 * 24 * 30 // 30 days
        });

		throw redirect(302, '/admin');
	}
};
