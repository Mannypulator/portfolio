<script lang="ts">
    import { Button } from '$lib/components/ui/button';
    import { Input } from '$lib/components/ui/input';
    import { Label } from '$lib/components/ui/label';
    import { Textarea } from '$lib/components/ui/textarea';
    import * as Card from '$lib/components/ui/card';
    import { enhance } from '$app/forms';
    import { Loader2 } from 'lucide-svelte';
    import { toast } from 'svelte-sonner';
    import type { Profile } from '$lib/types';

    let { data, form } = $props();
    let profile = $derived(data.profile as Profile | null);

    let saving = $state(false);
    const handleSave = () => {
        saving = true;
        return async ({ update, result }: { update: () => Promise<void>, result: { type: string } }) => {
            await update();
            saving = false;
            if (result.type === 'success') toast.success('Profile saved!');
            else toast.error('Failed to save profile.');
        };
    };
</script>

<div class="max-w-2xl mx-auto">
    <div class="flex items-center justify-between mb-6">
        <div>
            <h1 class="text-2xl font-semibold">Profile</h1>
            <p class="text-sm text-muted-foreground mt-1">Controls what visitors see on your public homepage.</p>
        </div>
    </div>


    <form method="POST" use:enhance={handleSave} enctype="multipart/form-data" class="space-y-6">
        <Card.Root>
            <Card.Header>
                <Card.Title>Identity</Card.Title>
                <Card.Description>Your name and logo shown in the navbar and hero.</Card.Description>
            </Card.Header>
            <Card.Content class="space-y-4">
                <div class="space-y-2">
                    <Label for="name">Display Name</Label>
                    <Input id="name" name="name" value={profile?.name ?? ''} placeholder="e.g. Manny" required />
                </div>

                <div class="space-y-2">
                    <Label for="logo">Logo / Avatar</Label>
                    {#if profile?.logo_url}
                        <img src={profile.logo_url} alt="Logo" class="h-16 w-16 rounded-full object-cover mb-2 border border-border" />
                    {/if}
                    <Input type="file" id="logo" name="logo" accept="image/*" />
                    <p class="text-xs text-muted-foreground">Shown in the navbar. Upload a square image for best results.</p>
                </div>
            </Card.Content>
        </Card.Root>

        <Card.Root>
            <Card.Header>
                <Card.Title>Hero Section</Card.Title>
                <Card.Description>The main headline and description visitors see first.</Card.Description>
            </Card.Header>
            <Card.Content class="space-y-4">
                <div class="space-y-2">
                    <Label for="hero_text">Hero Text (main headline)</Label>
                    <Input id="hero_text" name="hero_text" value={profile?.hero_text ?? ''} placeholder="I build things for the web" required />
                    <p class="text-xs text-muted-foreground">Appears as the large title in the hero section.</p>
                </div>
                <div class="space-y-2">
                    <Label for="hero_subtext">Hero Subtext (description)</Label>
                    <Textarea id="hero_subtext" name="hero_subtext" value={profile?.hero_subtext ?? ''} placeholder="Full-stack developer crafting..." />
                    <p class="text-xs text-muted-foreground">The paragraph below the headline.</p>
                </div>
            </Card.Content>
        </Card.Root>

        <Card.Root>
            <Card.Header>
                <Card.Title>Skills</Card.Title>
                <Card.Description>The tech badges shown in the hero section.</Card.Description>
            </Card.Header>
            <Card.Content class="space-y-4">
                <div class="space-y-2">
                    <Label for="skills">Skills (comma separated)</Label>
                    <Input id="skills" name="skills" value={profile?.skills?.join(', ') ?? ''} placeholder="SvelteKit, TypeScript, Node.js" />
                    <p class="text-xs text-muted-foreground">e.g. <code>SvelteKit, TypeScript, Supabase, Tailwind</code></p>
                </div>
            </Card.Content>
        </Card.Root>

        <Card.Root>
            <Card.Header>
                <Card.Title>Contact & Social Links</Card.Title>
            </Card.Header>
            <Card.Content class="space-y-4">
                <div class="space-y-2">
                    <Label for="email">Email</Label>
                    <Input type="email" id="email" name="email" value={profile?.email ?? ''} placeholder="hello@example.com" />
                </div>
                <div class="space-y-2">
                    <Label for="github_url">GitHub URL</Label>
                    <Input type="url" id="github_url" name="github_url" value={profile?.github_url ?? ''} placeholder="https://github.com/username" />
                </div>
                <div class="space-y-2">
                    <Label for="linkedin_url">LinkedIn URL</Label>
                    <Input type="url" id="linkedin_url" name="linkedin_url" value={profile?.linkedin_url ?? ''} placeholder="https://linkedin.com/in/username" />
                </div>
            </Card.Content>
        </Card.Root>

        <Card.Root>
            <Card.Header>
                <Card.Title>About Section</Card.Title>
                <Card.Description>The bio text shown in the About section of your portfolio.</Card.Description>
            </Card.Header>
            <Card.Content class="space-y-4">
                <div class="space-y-2">
                    <Label for="about_title">About Title</Label>
                    <Input id="about_title" name="about_title" value={profile?.about_title ?? ''} placeholder="Crafting digital experiences with purpose" />
                </div>
                <div class="space-y-2">
                    <Label for="about_text">About Text</Label>
                    <Textarea id="about_text" name="about_text" rows={6} value={profile?.about_text ?? ''} placeholder="Write a few paragraphs about yourself. Separate paragraphs with a blank line." />
                    <p class="text-xs text-muted-foreground">Separate paragraphs with a blank line.</p>
                </div>
            </Card.Content>
        </Card.Root>

        <div class="flex justify-end">
            <Button type="submit" disabled={saving}>
                {#if saving}
                    <Loader2 class="mr-2 h-4 w-4 animate-spin" />
                    Saving…
                {:else}
                    Save Profile
                {/if}
            </Button>
        </div>
    </form>
</div>
