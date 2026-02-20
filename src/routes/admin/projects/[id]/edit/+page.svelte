<script lang="ts">
    import { Button } from "$lib/components/ui/button";
    import { Input } from "$lib/components/ui/input";
    import { Label } from "$lib/components/ui/label";
    import { Textarea } from "$lib/components/ui/textarea";
    import { Checkbox } from "$lib/components/ui/checkbox";
    import * as Card from "$lib/components/ui/card";
    import * as AlertDialog from '$lib/components/ui/alert-dialog';
    import { enhance } from '$app/forms';
    import { Loader2 } from 'lucide-svelte';
    import type { Project } from '$lib/types';
    
    let { data, form } = $props();
    let project = $derived(data.project as Project);

    let updating = $state(false);
    let deleting = $state(false);
    let confirmOpen = $state(false);

    const handleUpdate = () => {
        updating = true;
        return async ({ update }: { update: () => Promise<void> }) => {
            await update();
            updating = false;
        };
    };

    const handleDelete = () => {
        deleting = true;
        return async ({ update }: { update: () => Promise<void> }) => {
            await update();
            deleting = false;
        };
    };
</script>

<div class="max-w-2xl mx-auto">
    <div class="flex items-center justify-between mb-6">
        <h1 class="text-2xl font-semibold">Edit Project</h1>
        <div class="flex gap-2">
            <Button variant="outline" href="/admin/projects">Cancel</Button>
        </div>
    </div>

    <Card.Root>
        <Card.Content class="pt-6">
            <form method="POST" action="?/update" use:enhance={handleUpdate} class="space-y-6" enctype="multipart/form-data">
                <!-- Title -->
                <div class="space-y-2">
                    <Label for="title">Project Title</Label>
                    <Input type="text" id="title" name="title" value={project.title} required />
                </div>

                <!-- Slug -->
                <div class="space-y-2">
                    <Label for="slug">Slug (URL)</Label>
                    <Input type="text" id="slug" name="slug" value={project.slug} required />
                </div>

                <!-- Description -->
                <div class="space-y-2">
                    <Label for="description">Short Description</Label>
                    <Textarea id="description" name="description" value={project.description || ''} />
                </div>

                <!-- Content (Markdown) -->
                <div class="space-y-2">
                    <Label for="content">Full Content (Markdown)</Label>
                    <Textarea id="content" name="content" class="min-h-[200px] font-mono" value={project.content || ''} />
                </div>

                <!-- Tech Stack -->
                <div class="space-y-2">
                    <Label for="stack">Tech Stack (comma separated)</Label>
                    <Input type="text" id="stack" name="stack" value={project.stack ? project.stack.join(', ') : ''} />
                </div>

                <!-- Links -->
                <div class="grid gap-4 sm:grid-cols-2">
                    <div class="space-y-2">
                        <Label for="live_link">Live Demo URL</Label>
                        <Input type="url" id="live_link" name="live_link" value={project.live_link || ''} />
                    </div>
                    <div class="space-y-2">
                        <Label for="github_link">GitHub URL</Label>
                        <Input type="url" id="github_link" name="github_link" value={project.github_link || ''} />
                    </div>
                </div>

                <!-- Featured -->
                 <div class="flex items-center space-x-2">
                    <!-- Note: Checkbox handling in Svelte 5 / Shadcn might need manual checked state management or just standard input -->
                    <input type="checkbox" id="featured" name="featured" class="h-4 w-4 rounded border-gray-300 text-primary focus:ring-primary" checked={project.featured} />
                    <Label for="featured" class="font-normal">Feature this project on homepage?</Label>
                </div>

                <!-- Cover Image (URL for now) -->
                 <!-- Cover Image -->
                <div class="space-y-2">
                     <Label for="cover_image">Cover Image</Label>
                     {#if project.cover_image}
                        <img src={project.cover_image} alt="Cover" class="h-32 w-auto object-cover rounded-md mb-2" />
                     {/if}
                     <Input type="file" id="cover_image" name="cover_image" accept="image/*" />
                     <p class="text-xs text-muted-foreground">Upload a new cover image to replace the current one.</p>
                </div>

                <!-- Gallery -->
                <div class="space-y-2">
                     <Label for="gallery">Gallery Images</Label>
                     {#if project.gallery && project.gallery.length > 0}
                        <div class="flex gap-2 overflow-x-auto py-2">
                            {#each project.gallery as img}
                                <img src={img} alt="Gallery" class="h-20 w-20 object-cover rounded-md" />
                            {/each}
                        </div>
                     {/if}
                     <Input type="file" id="gallery" name="gallery" accept="image/*" multiple />
                     <p class="text-xs text-muted-foreground">Add images to the gallery.</p>
                </div>
                
                {#if updating}
                <div class="flex items-center gap-2 text-sm text-muted-foreground">
                    <Loader2 class="h-4 w-4 animate-spin" />
                    <span>Uploading images and saving changes, please wait…</span>
                </div>
                {/if}
                <div class="flex justify-end pt-4 gap-4">
                    <Button type="submit" disabled={updating}>
                        {#if updating}
                            <Loader2 class="mr-2 h-4 w-4 animate-spin" />
                            Saving…
                        {:else}
                            Update Project
                        {/if}
                    </Button>
                </div>
            </form>
        </Card.Content>
    </Card.Root>

    <div class="mt-8 border-t pt-6">
        <h2 class="text-lg font-semibold text-destructive mb-4">Danger Zone</h2>
        <Card.Root class="border-destructive/20 bg-destructive/5">
            <Card.Content class="flex items-center justify-between py-4">
                <div>
                    <p class="font-medium">Delete this project</p>
                    <p class="text-sm text-muted-foreground">This action cannot be undone.</p>
                </div>
                <Button variant="destructive" disabled={deleting} onclick={() => confirmOpen = true}>
                    {#if deleting}
                        <Loader2 class="mr-2 h-4 w-4 animate-spin" />
                        Deleting…
                    {:else}
                        Delete Project
                    {/if}
                </Button>
            </Card.Content>
        </Card.Root>
    </div>
</div>


<!-- Confirmation Dialog -->
<AlertDialog.Root bind:open={confirmOpen}>
    <AlertDialog.Content>
        <AlertDialog.Header>
            <AlertDialog.Title>Delete Project?</AlertDialog.Title>
            <AlertDialog.Description>
                This action cannot be undone. <strong>{project.title}</strong> will be permanently deleted.
            </AlertDialog.Description>
        </AlertDialog.Header>
        <AlertDialog.Footer>
            <AlertDialog.Cancel onclick={() => confirmOpen = false}>Cancel</AlertDialog.Cancel>
            <form action="?/delete" method="POST" use:enhance={handleDelete}>
                <Button
                    type="submit"
                    class="bg-destructive hover:bg-destructive/90 text-white w-full"
                    onclick={() => confirmOpen = false}
                >
                    {#if deleting}
                        <Loader2 class="mr-2 h-4 w-4 animate-spin" />
                        Deleting…
                    {:else}
                        Yes, delete
                    {/if}
                </Button>
            </form>
        </AlertDialog.Footer>
    </AlertDialog.Content>
</AlertDialog.Root>
