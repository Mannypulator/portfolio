import { fail, redirect } from '@sveltejs/kit';
import { getSupabase } from '$lib/server/supabase-admin';
import { uploadToCloudinary } from '$lib/server/cloudinary';
import type { Actions } from './$types';

export const actions: Actions = {
    default: async ({ request, locals, cookies }) => {
        // Double check auth just in case
        if (!locals.user) {
            throw redirect(302, '/admin/login');
        }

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

        let cover_image = '';
        if (coverImageFile && coverImageFile.size > 0) {
            try {
                cover_image = await uploadToCloudinary(coverImageFile, 'portfolio/covers');
            } catch (err) {
                console.error('Failed to upload cover image:', err);
                return fail(500, { error: true, message: 'Failed to upload cover image.' });
            }
        }

        const gallery: string[] = [];
        if (galleryFiles && galleryFiles.length > 0) {
             for (const file of galleryFiles) {
                 if (file.size > 0) {
                     try {
                         const url = await uploadToCloudinary(file, 'portfolio/gallery');
                         gallery.push(url);
                     } catch (err) {
                         console.error('Failed to upload gallery image:', err);
                         // Continue uploading others? or fail? Let's just log for now.
                     }
                 }
             }
        }

        const supabase = getSupabase(cookies.get('sb-access-token'));
        const { error } = await supabase.from('projects').insert({
            title,
            slug,
            description,
            content,
            stack,
            live_link,
            github_link,
            cover_image,
            gallery, // Add gallery to insert
            featured
        });

        if (error) {
            console.error('Error creating project:', error);
            if (error.code === '23505') { // Unique violation
                 return fail(400, { error: true, message: 'Slug already exists. Please choose another.' });
            }
            return fail(500, { error: true, message: error.message });
        }

        throw redirect(303, '/admin/projects');
    }
};
