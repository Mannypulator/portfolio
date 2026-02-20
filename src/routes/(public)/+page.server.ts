import { getSupabase } from '$lib/server/supabase-admin';
import type { PageServerLoad } from './$types';

export const load: PageServerLoad = async ({ cookies }) => {
    const supabase = getSupabase(cookies.get('sb-access-token'));

    const [{ data: projects }, { data: profile }] = await Promise.all([
        supabase
            .from('projects')
            .select('id, title, slug, description, cover_image, stack, featured')
            .order('created_at', { ascending: false }),
        supabase
            .from('profile')
            .select('*')
            .limit(1)
            .single()
    ]);

    return {
        projects: projects ?? [],
        profile
    };
};
