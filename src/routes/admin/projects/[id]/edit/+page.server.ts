import { fail, redirect, error } from '@sveltejs/kit';
import { getSupabase } from '$lib/server/supabase-admin';
import { uploadToCloudinary } from '$lib/server/cloudinary';
import type { PageServerLoad, Actions } from './$types';

export const load: PageServerLoad = async ({ params, cookies }) => {
    const { id } = params;

    const supabase = getSupabase(cookies.get('sb-access-token'));
    const { data: project, error: fetchError } = await supabase
        .from('projects')
        .select('*')
        .eq('id', id)
        .single();

    if (fetchError || !project) {
        console.error('Error fetching project:', fetchError);
        throw error(404, 'Project not found');
    }

    return { project };
};

export const actions: Actions = {
    update: async ({ request, params, locals, cookies }) => {
        if (!locals.user) throw redirect(302, '/admin/login');
        
        const { id } = params;
        const formData = await request.formData();
        
        const title = formData.get('title') as string;
        const slug = formData.get('slug') as string;
        const description = formData.get('description') as string;
        const content = formData.get('content') as string;
        const stackRaw = formData.get('stack') as string;
        const live_link = formData.get('live_link') as string;
        const github_link = formData.get('github_link') as string;
        const coverImageFile = formData.get('cover_image') as File;
        const galleryFiles = formData.getAll('gallery') as File[];
        const featured = formData.get('featured') === 'on';

        if (!title || !slug) {
            return fail(400, { missing: true, message: 'Title and Slug are required.' });
        }

        const stack = stackRaw ? stackRaw.split(',').map(s => s.trim()).filter(s => s) : [];

        const updates: any = {
            title,
            slug,
            description,
            content,
            stack,
            live_link,
            github_link,
            featured
        };
        
        const supabase = getSupabase(cookies.get('sb-access-token'));

        if (coverImageFile && coverImageFile.size > 0) {
            try {
                const url = await uploadToCloudinary(coverImageFile, 'portfolio/covers');
                updates.cover_image = url;
            } catch (err) {
                 console.error('Failed to upload cover image:', err);
                 return fail(500, { error: true, message: 'Failed to upload cover image.' });
            }
        }

        if (galleryFiles && galleryFiles.length > 0 && galleryFiles.some(f => f.size > 0)) {
             const newGalleryUrls: string[] = [];
             for (const file of galleryFiles) {
                 if (file.size > 0) {
                     try {
                         const url = await uploadToCloudinary(file, 'portfolio/gallery');
                         newGalleryUrls.push(url);
                     } catch (err) {
                         console.error('Failed to upload gallery image:', err);
                     }
                 }
             }

             if (newGalleryUrls.length > 0) {
                  const { data: currentProject } = await supabase.from('projects').select('gallery').eq('id', id).single();
                  const currentGallery = currentProject?.gallery || [];
                  updates.gallery = [...currentGallery, ...newGalleryUrls];
             }
        }

        const { error: updateError } = await supabase
            .from('projects')
            .update(updates)
            .eq('id', id);

        if (updateError) {
             console.error('Error updating project:', updateError);
             return fail(500, { error: true, message: updateError.message });
        }

        throw redirect(303, '/admin/projects');
    },

    delete: async ({ params, locals, cookies }) => {
        if (!locals.user) throw redirect(302, '/admin/login');
        const { id } = params;

        const supabase = getSupabase(cookies.get('sb-access-token'));
        const { error: deleteError } = await supabase
            .from('projects')
            .delete()
            .eq('id', id);

        if (deleteError) {
             console.error('Error deleting project:', deleteError);
             return fail(500, { error: true, message: deleteError.message });
        }

        throw redirect(303, '/admin/projects');
    }
};
