import { redirect, type Handle } from '@sveltejs/kit';
import { supabaseServer } from '$lib/server/supabase-admin';

export const handle: Handle = async ({ event, resolve }) => {
    const accessToken = event.cookies.get('sb-access-token');
    const refreshToken = event.cookies.get('sb-refresh-token');

    event.locals.user = null;

    if (accessToken) {
        const { data: { user }, error } = await supabaseServer.auth.getUser(accessToken);
        
        if (user) {
            event.locals.user = {
                userId: user.id,
                email: user.email!,
                role: 'admin' // Supabase roles are handled differently, but for now assume authenticated = admin
            };
        } else if (error && refreshToken) {
            // Token expired, try to refresh
            const { data, error: refreshError } = await supabaseServer.auth.refreshSession({ refresh_token: refreshToken });
            
            if (data.session) {
                 event.cookies.set('sb-access-token', data.session.access_token, {
                    path: '/',
                    httpOnly: true,
                    sameSite: 'lax',
                    secure: process.env.NODE_ENV === 'production',
                    maxAge: data.session.expires_in
                });
                
                event.cookies.set('sb-refresh-token', data.session.refresh_token, {
                     path: '/',
                     httpOnly: true,
                     sameSite: 'lax',
                     secure: process.env.NODE_ENV === 'production',
                     maxAge: 60 * 60 * 24 * 30
                });
                
                if (data.user) {
                     event.locals.user = {
                        userId: data.user.id,
                        email: data.user.email!,
                        role: 'admin'
                     };
                }
            }
        }
    }

	return await resolve(event);
};
