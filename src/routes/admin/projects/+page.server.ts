import { getSupabase } from '$lib/server/supabase-admin';
import { fail, redirect } from '@sveltejs/kit';
import type { PageServerLoad, Actions } from './$types';

export const load: PageServerLoad = async ({ cookies }) => {
    const supabase = getSupabase(cookies.get('sb-access-token'));
    const { data: projects, error } = await supabase
        .from('projects')
        .select('*')
        .order('created_at', { ascending: false });

    if (error) {
        console.error('Error fetching projects:', error);
        return { projects: [] };
    }

    return { projects: projects ?? [] };
};

export const actions: Actions = {
    delete: async ({ request, locals, cookies }) => {
        if (!locals.user) throw redirect(302, '/admin/login');
        
        const formData = await request.formData();
        const id = formData.get('id') as string;

        const supabase = getSupabase(cookies.get('sb-access-token'));
        const { error: deleteError } = await supabase
            .from('projects')
            .delete()
            .eq('id', id);

        if (deleteError) {
            return fail(500, {
                error: 'Failed to delete project'
            });
        }

        return { success: true };
    }
};
