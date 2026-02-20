import { fail, redirect } from '@sveltejs/kit';
import { getSupabase } from '$lib/server/supabase-admin';
import { uploadToCloudinary } from '$lib/server/cloudinary';
import type { PageServerLoad, Actions } from './$types';

export const load: PageServerLoad = async ({ cookies }) => {
    const supabase = getSupabase(cookies.get('sb-access-token'));

    const { data: profile } = await supabase
        .from('profile')
        .select('*')
        .limit(1)
        .single();

    return { profile };
};

export const actions: Actions = {
    default: async ({ request, locals, cookies }) => {
        if (!locals.user) throw redirect(302, '/admin/login');

        const formData = await request.formData();
        const name = formData.get('name') as string;
        const hero_text = formData.get('hero_text') as string;
        const hero_subtext = formData.get('hero_subtext') as string;
        const skillsRaw = formData.get('skills') as string;
        const email = formData.get('email') as string;
        const github_url = formData.get('github_url') as string;
        const linkedin_url = formData.get('linkedin_url') as string;
        const about_title = formData.get('about_title') as string;
        const about_text = formData.get('about_text') as string;
        const logoFile = formData.get('logo') as File;

        if (!name || !hero_text) {
            return fail(400, { error: true, message: 'Name and hero text are required.' });
        }

        const skills = skillsRaw
            ? skillsRaw.split(',').map(s => s.trim()).filter(Boolean)
            : [];

        const supabase = getSupabase(cookies.get('sb-access-token'));

        // Fetch the existing profile to get its id
        const { data: existing } = await supabase
            .from('profile')
            .select('id, logo_url')
            .limit(1)
            .single();

        const updates: Record<string, unknown> = {
            name,
            hero_text,
            hero_subtext,
            skills,
            email,
            github_url,
            linkedin_url,
            about_title: about_title || null,
            about_text: about_text || null,
            updated_at: new Date().toISOString()
        };

        // Upload new logo if provided
        if (logoFile && logoFile.size > 0) {
            try {
                updates.logo_url = await uploadToCloudinary(logoFile, 'portfolio/profile');
            } catch (err) {
                console.error('Logo upload failed:', err);
                return fail(500, { error: true, message: 'Failed to upload logo.' });
            }
        }

        let error;
        if (existing) {
            ({ error } = await supabase.from('profile').update(updates).eq('id', existing.id));
        } else {
            ({ error } = await supabase.from('profile').insert(updates));
        }

        if (error) {
            console.error('Profile save error:', error);
            return fail(500, { error: true, message: error.message });
        }

        return { success: true };
    }
};
