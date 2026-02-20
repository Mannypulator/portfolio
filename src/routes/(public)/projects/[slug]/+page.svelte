<script lang="ts">
    import { Github, ExternalLink, ArrowLeft, Calendar, Layers } from 'lucide-svelte';
    import type { Project } from '$lib/types';

    let { data } = $props();
    let project = $derived(data.project as Project);

    const formattedDate = $derived(new Date(project.created_at).toLocaleDateString('en-US', {
        year: 'numeric', month: 'long', day: 'numeric'
    }));
</script>

<svelte:head>
    <title>{project.title} | Portfolio</title>
    <meta name="description" content={project.description ?? `Project: ${project.title}`} />
</svelte:head>

<!-- Back link -->
<div class="max-w-5xl mx-auto px-6 pt-28 pb-4">
    <a href="/#projects" class="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors">
        <ArrowLeft class="h-4 w-4" />
        Back to projects
    </a>
</div>

<!-- Hero image -->
{#if project.cover_image}
    <div class="max-w-5xl mx-auto px-6 mb-10">
        <div class="overflow-hidden rounded-2xl border border-border aspect-video">
            <img
                src={project.cover_image}
                alt={project.title}
                class="w-full h-full object-cover"
            />
        </div>
    </div>
{/if}

<!-- Content + Sidebar -->
<div class="max-w-5xl mx-auto px-6 pb-24 grid md:grid-cols-[1fr_280px] gap-12">
    <!-- Main content -->
    <article>
        <h1 class="text-4xl font-bold tracking-tight mb-4">{project.title}</h1>

        {#if project.description}
            <p class="text-lg text-muted-foreground mb-8 leading-relaxed">{project.description}</p>
        {/if}

        {#if project.content}
            <div class="prose prose-neutral dark:prose-invert max-w-none text-foreground/90 leading-relaxed space-y-4">
                <!-- Render content as plain text paragraphs; markdown rendering can be added later -->
                {#each project.content.split('\n\n') as para}
                    {#if para.trim()}
                        {#if para.startsWith('# ')}
                            <h2 class="text-2xl font-bold mt-8 mb-3">{para.slice(2)}</h2>
                        {:else if para.startsWith('## ')}
                            <h3 class="text-xl font-bold mt-6 mb-2">{para.slice(3)}</h3>
                        {:else if para.startsWith('- ')}
                            <ul class="list-disc list-inside space-y-1 text-muted-foreground">
                                {#each para.split('\n') as item}
                                    {#if item.startsWith('- ')}
                                        <li>{item.slice(2)}</li>
                                    {/if}
                                {/each}
                            </ul>
                        {:else}
                            <p class="text-muted-foreground">{para}</p>
                        {/if}
                    {/if}
                {/each}
            </div>
        {/if}

        <!-- Gallery -->
        {#if project.gallery && project.gallery.length > 0}
            <div class="mt-12">
                <h2 class="text-xl font-semibold mb-5">Gallery</h2>
                <div class="grid sm:grid-cols-2 gap-4">
                    {#each project.gallery as img}
                        <div class="overflow-hidden rounded-xl border border-border aspect-video">
                            <img src={img} alt="Gallery" class="w-full h-full object-cover hover:scale-105 transition-transform duration-500" />
                        </div>
                    {/each}
                </div>
            </div>
        {/if}
    </article>

    <!-- Sidebar -->
    <aside class="space-y-6">
        <!-- Links -->
        <div class="rounded-xl border border-border bg-card p-5 space-y-3">
            <h3 class="font-semibold text-sm uppercase tracking-wide text-muted-foreground">Links</h3>
            {#if project.live_link}
                <a
                    href={project.live_link}
                    target="_blank"
                    rel="noopener"
                    class="flex items-center gap-2.5 w-full rounded-lg border border-border bg-background px-4 py-2.5 text-sm font-medium hover:bg-muted transition-colors"
                >
                    <ExternalLink class="h-4 w-4 text-primary" />
                    Live Demo
                </a>
            {/if}
            {#if project.github_link}
                <a
                    href={project.github_link}
                    target="_blank"
                    rel="noopener"
                    class="flex items-center gap-2.5 w-full rounded-lg border border-border bg-background px-4 py-2.5 text-sm font-medium hover:bg-muted transition-colors"
                >
                    <Github class="h-4 w-4" />
                    GitHub
                </a>
            {/if}
            {#if !project.live_link && !project.github_link}
                <p class="text-sm text-muted-foreground">No links available.</p>
            {/if}
        </div>

        <!-- Tech stack -->
        {#if project.stack && project.stack.length > 0}
            <div class="rounded-xl border border-border bg-card p-5">
                <h3 class="font-semibold text-sm uppercase tracking-wide text-muted-foreground mb-3 flex items-center gap-2">
                    <Layers class="h-4 w-4" />
                    Tech Stack
                </h3>
                <div class="flex flex-wrap gap-2">
                    {#each project.stack as tech}
                        <span class="rounded-full border border-border bg-muted/60 px-3 py-1 text-xs font-medium">{tech}</span>
                    {/each}
                </div>
            </div>
        {/if}

        <!-- Date -->
        <div class="rounded-xl border border-border bg-card p-5">
            <h3 class="font-semibold text-sm uppercase tracking-wide text-muted-foreground mb-2 flex items-center gap-2">
                <Calendar class="h-4 w-4" />
                Published
            </h3>
            <p class="text-sm">{formattedDate}</p>
        </div>
    </aside>
</div>
