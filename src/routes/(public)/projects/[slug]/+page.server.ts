import { error } from '@sveltejs/kit';
import { getSupabase } from '$lib/server/supabase-admin';
import type { PageServerLoad } from './$types';

export const load: PageServerLoad = async ({ params, cookies }) => {
    const supabase = getSupabase(cookies.get('sb-access-token'));

    const { data: project, error: fetchError } = await supabase
        .from('projects')
        .select('*')
        .eq('slug', params.slug)
        .single();

    if (fetchError || !project) {
        throw error(404, 'Project not found');
    }

    return { project };
};
