import type { LayoutServerLoad } from './$types';
import { getSupabase } from '$lib/server/supabase-admin';

export const load: LayoutServerLoad = async ({ cookies }) => {
    const supabase = getSupabase(cookies.get('sb-access-token'));

    const { data: profile } = await supabase
        .from('profile')
        .select('name, logo_url, github_url, linkedin_url, email')
        .limit(1)
        .single();

    return { profile };
};
