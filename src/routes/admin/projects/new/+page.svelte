<script lang="ts">
    import { Button } from "$lib/components/ui/button";
    import { Input } from "$lib/components/ui/input";
    import { Label } from "$lib/components/ui/label";
    import { Textarea } from "$lib/components/ui/textarea";
    import { Checkbox } from "$lib/components/ui/checkbox";
    import * as Card from "$lib/components/ui/card";
    import { enhance } from '$app/forms';
    import { Loader2 } from 'lucide-svelte';

    let { form } = $props();
    let loading = $state(false);
    const handleSubmit = () => {
        loading = true;
        return async ({ update }: { update: () => Promise<void> }) => {
            await update();
            loading = false;
        };
    };
</script>

<div class="max-w-2xl mx-auto">
    <div class="flex items-center justify-between mb-6">
        <h1 class="text-2xl font-semibold">Add New Project</h1>
        <Button variant="outline" href="/admin/projects">Cancel</Button>
    </div>

    <Card.Root>
        <Card.Content class="pt-6">
            <form method="POST" use:enhance={handleSubmit} class="space-y-6" enctype="multipart/form-data">
                <!-- Title -->
                <div class="space-y-2">
                    <Label for="title">Project Title</Label>
                    <Input type="text" id="title" name="title" placeholder="e.g. Portfolio Website" required />
                </div>

                <!-- Slug -->
                <div class="space-y-2">
                    <Label for="slug">Slug (URL)</Label>
                    <Input type="text" id="slug" name="slug" placeholder="e.g. portfolio-website" required />
                    <p class="text-xs text-muted-foreground">Unique identifier for the URL.</p>
                </div>

                <!-- Description -->
                <div class="space-y-2">
                    <Label for="description">Short Description</Label>
                    <Textarea id="description" name="description" placeholder="Brief overview..." />
                </div>

                <!-- Content (Markdown) -->
                <div class="space-y-2">
                    <Label for="content">Full Content (Markdown)</Label>
                    <Textarea id="content" name="content" class="min-h-[200px] font-mono" placeholder="# Project Details..." />
                </div>

                <!-- Tech Stack -->
                <div class="space-y-2">
                    <Label for="stack">Tech Stack (comma separated)</Label>
                    <Input type="text" id="stack" name="stack" placeholder="SvelteKit, Tailwind, Supabase" />
                </div>

                <!-- Links -->
                <div class="grid gap-4 sm:grid-cols-2">
                    <div class="space-y-2">
                        <Label for="live_link">Live Demo URL</Label>
                        <Input type="url" id="live_link" name="live_link" placeholder="https://..." />
                    </div>
                    <div class="space-y-2">
                        <Label for="github_link">GitHub URL</Label>
                        <Input type="url" id="github_link" name="github_link" placeholder="https://github.com/..." />
                    </div>
                </div>

                <!-- Featured -->
                 <div class="flex items-center space-x-2">
                    <Checkbox id="featured" name="featured" />
                    <Label for="featured" class="font-normal">Feature this project on homepage?</Label>
                </div>

                <!-- Cover Image (URL for now) -->
                <div class="space-y-2">
                     <Label for="cover_image">Cover Image</Label>
                     <Input type="file" id="cover_image" name="cover_image" accept="image/*" />
                     <p class="text-xs text-muted-foreground">Upload a cover image.</p>
                </div>

                <!-- Gallery Images -->
                <div class="space-y-2">
                     <Label for="gallery">Gallery Images</Label>
                     <Input type="file" id="gallery" name="gallery" accept="image/*" multiple />
                     <p class="text-xs text-muted-foreground">Upload multiple images for the project gallery.</p>
                </div>
                
                {#if loading}
                <div class="flex items-center gap-2 text-sm text-muted-foreground">
                    <Loader2 class="h-4 w-4 animate-spin" />
                    <span>Uploading images and saving project, please wait…</span>
                </div>
                {/if}
                <div class="flex justify-end pt-4">
                    <Button type="submit" disabled={loading}>
                        {#if loading}
                            <Loader2 class="mr-2 h-4 w-4 animate-spin" />
                            Creating…
                        {:else}
                            Create Project
                        {/if}
                    </Button>
                </div>
            </form>
        </Card.Content>
    </Card.Root>
</div>
