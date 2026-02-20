<script lang="ts">
    import { Github, ExternalLink, ArrowRight, Code2, Layers, Zap } from 'lucide-svelte';
    import { onMount } from 'svelte';
    import type { Project, Profile } from '$lib/types';

    let { data } = $props();
    let projects = $derived(data.projects as Project[]);
    let profile = $derived(data.profile as Profile | null);
    let featured = $derived(projects.filter(p => p.featured));
    let rest = $derived(projects.filter(p => !p.featured));

    onMount(() => {
        const observer = new IntersectionObserver(
            (entries) => entries.forEach(e => {
                if (e.isIntersecting) {
                    e.target.classList.add('revealed');
                    observer.unobserve(e.target);
                }
            }),
            { threshold: 0.1 }
        );
        document.querySelectorAll('.reveal').forEach(el => observer.observe(el));
        return () => observer.disconnect();
    });
</script>

<svelte:head>
    <title>{profile?.name ?? 'Portfolio'} – {profile?.hero_text ?? 'Developer'}</title>
    <meta name="description" content={profile?.hero_subtext ?? 'Full-stack developer portfolio'} />
    <meta property="og:title" content="{profile?.name ?? 'Portfolio'} – {profile?.hero_text ?? 'Developer'}" />
    <meta property="og:description" content={profile?.hero_subtext ?? 'Full-stack developer portfolio'} />
    <meta name="twitter:card" content="summary" />
</svelte:head>

<!-- ===== HERO ===== -->
<section class="relative min-h-screen flex items-center justify-center overflow-hidden bg-background">
    <!-- Gradient blobs -->
    <div class="pointer-events-none absolute inset-0 overflow-hidden">
        <div class="absolute -top-40 -left-40 w-[600px] h-[600px] rounded-full bg-primary/10 blur-[120px] animate-pulse"></div>
        <div class="absolute -bottom-40 -right-20 w-[500px] h-[500px] rounded-full bg-blue-500/10 blur-[100px] animate-pulse" style="animation-delay: 1.5s"></div>
    </div>

    <!-- Grid overlay -->
    <div class="pointer-events-none absolute inset-0 bg-[linear-gradient(to_right,hsl(var(--border))_1px,transparent_1px),linear-gradient(to_bottom,hsl(var(--border))_1px,transparent_1px)] bg-size-[4rem_4rem] opacity-30"></div>

    <div class="relative max-w-6xl mx-auto px-6 pt-24 pb-16 text-center">
        <div class="inline-flex items-center gap-2 rounded-full border border-border bg-muted/60 px-4 py-1.5 text-sm text-muted-foreground mb-8 backdrop-blur-sm">
            <span class="relative flex h-2 w-2">
                <span class="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
                <span class="relative inline-flex rounded-full h-2 w-2 bg-green-500"></span>
            </span>
            Available for new projects
        </div>

        <h1 class="text-5xl sm:text-7xl font-bold tracking-tight leading-tight mb-6">
            Hi, I'm <span class="bg-linear-to-r from-primary via-blue-400 to-blue-600 bg-clip-text text-transparent">{profile?.name ?? 'Manny'}</span>
            <br />
            <span class="text-foreground/80">{profile?.hero_text ?? 'I build things for the web'}</span>
        </h1>

        <p class="text-lg sm:text-xl text-muted-foreground max-w-2xl mx-auto mb-10 leading-relaxed">
            {profile?.hero_subtext ?? 'Full-stack developer crafting fast, elegant, and accessible web experiences.'}
        </p>

        <div class="flex flex-wrap items-center justify-center gap-4">
            <a
                href="/#projects"
                class="inline-flex items-center gap-2 rounded-full bg-primary text-primary-foreground px-7 py-3 text-sm font-semibold hover:bg-primary/90 transition-all hover:shadow-lg hover:shadow-primary/25 hover:-translate-y-0.5"
            >
                View my work
                <ArrowRight class="h-4 w-4" />
            </a>
            <a
                href="/#contact"
                class="inline-flex items-center gap-2 rounded-full border border-border bg-background/60 backdrop-blur-sm px-7 py-3 text-sm font-semibold hover:bg-muted transition-all hover:-translate-y-0.5"
            >
                Get in touch
            </a>
        </div>

        <!-- Tech badges -->
        <div class="flex flex-wrap justify-center gap-2 mt-14">
            {#each (profile?.skills ?? ['SvelteKit', 'TypeScript', 'Supabase', 'Tailwind', 'Node.js']) as tech}
                <span class="rounded-full border border-border bg-muted/40 px-3 py-1 text-xs font-medium text-muted-foreground backdrop-blur-sm">
                    {tech}
                </span>
            {/each}
        </div>
    </div>


</section>

<!-- ===== PROJECTS ===== -->
<section id="projects" class="max-w-6xl mx-auto px-6 py-24">
    <div class="mb-14 text-center">
        <p class="text-sm font-semibold uppercase tracking-widest text-primary mb-3">Work</p>
        <h2 class="text-4xl font-bold tracking-tight">Featured Projects</h2>
        <p class="text-muted-foreground mt-3 max-w-xl mx-auto">
            A selection of projects I've designed and built from the ground up.
        </p>
    </div>

    {#if projects.length === 0}
        <div class="text-center py-20 text-muted-foreground">
            <Layers class="h-10 w-10 mx-auto mb-4 opacity-40" />
            <p>No projects yet. Check back soon.</p>
        </div>
    {:else}
        <!-- Featured grid -->
        {#if featured.length > 0}
            <div class="grid gap-8 md:grid-cols-2 mb-8">
                {#each featured.slice(0, 2) as project}
                    <a
                        href="/projects/{project.slug}"
                        class="reveal group relative overflow-hidden rounded-2xl border border-border bg-card transition-all duration-300 hover:shadow-xl hover:shadow-primary/10 hover:-translate-y-1"
                    >
                        <div class="aspect-video bg-muted overflow-hidden">
                            {#if project.cover_image}
                                <img
                                    src={project.cover_image}
                                    alt={project.title}
                                    class="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                                />
                            {:else}
                                <div class="h-full w-full flex items-center justify-center bg-linear-to-br from-primary/10 to-blue-500/10">
                                    <Code2 class="h-12 w-12 text-muted-foreground/40" />
                                </div>
                            {/if}
                        </div>
                        <div class="p-6">
                            <span class="inline-block rounded-full bg-primary/10 text-primary text-xs font-semibold px-3 py-1 mb-3">Featured</span>
                            <h3 class="text-xl font-bold tracking-tight mb-2 group-hover:text-primary transition-colors">{project.title}</h3>
                            {#if project.description}
                                <p class="text-muted-foreground text-sm line-clamp-2 mb-4">{project.description}</p>
                            {/if}
                            {#if project.stack}
                                <div class="flex flex-wrap gap-1.5">
                                    {#each project.stack.slice(0, 4) as tech}
                                        <span class="rounded-md border border-border/60 bg-muted/50 px-2 py-0.5 text-xs text-muted-foreground">{tech}</span>
                                    {/each}
                                </div>
                            {/if}
                        </div>
                    </a>
                {/each}
            </div>
        {/if}

        <!-- All projects grid (3-col) -->
        <div class="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {#each (featured.length > 0 ? rest : projects) as project}
                <a
                    href="/projects/{project.slug}"
                    class="group overflow-hidden rounded-xl border border-border bg-card transition-all duration-300 hover:shadow-lg hover:shadow-primary/10 hover:-translate-y-1"
                >
                    <div class="aspect-video bg-muted overflow-hidden">
                        {#if project.cover_image}
                            <img
                                src={project.cover_image}
                                alt={project.title}
                                class="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                            />
                        {:else}
                            <div class="h-full w-full flex items-center justify-center bg-linear-to-br from-muted to-muted/50">
                                <Code2 class="h-8 w-8 text-muted-foreground/30" />
                            </div>
                        {/if}
                    </div>
                    <div class="p-5">
                        <h3 class="font-semibold mb-1.5 group-hover:text-primary transition-colors">{project.title}</h3>
                        {#if project.description}
                            <p class="text-muted-foreground text-sm line-clamp-2 mb-3">{project.description}</p>
                        {/if}
                        {#if project.stack}
                            <div class="flex flex-wrap gap-1">
                                {#each project.stack.slice(0, 3) as tech}
                                    <span class="rounded bg-muted px-1.5 py-0.5 text-xs text-muted-foreground">{tech}</span>
                                {/each}
                            </div>
                        {/if}
                    </div>
                </a>
            {/each}
        </div>
    {/if}
</section>

<!-- ===== ABOUT ===== -->
<section id="about" class="border-t border-border bg-muted/20">
    <div class="max-w-6xl mx-auto px-6 py-24 grid md:grid-cols-2 gap-16 items-center">
        <div>
            <p class="text-sm font-semibold uppercase tracking-widest text-primary mb-3">About</p>
            <h2 class="text-4xl font-bold tracking-tight mb-6">{profile?.about_title ?? 'Crafting digital experiences with purpose'}</h2>
            {#if profile?.about_text}
                {#each profile.about_text.split('\n\n') as para}
                    {#if para.trim()}
                        <p class="text-muted-foreground leading-relaxed mb-4">{para}</p>
                    {/if}
                {/each}
            {:else}
                <p class="text-muted-foreground leading-relaxed mb-4">
                    I'm a full-stack developer with a passion for building clean, performant applications.
                    I care deeply about developer experience, UI polish, and shipping things that actually work.
                </p>
                <p class="text-muted-foreground leading-relaxed">
                    When I'm not coding, I'm exploring new tech, open-source projects, or finding ways to automate the boring stuff.
                </p>
            {/if}
        </div>
        <div class="grid grid-cols-2 gap-4">
            {#each [
                { icon: Code2, label: 'Clean Code', desc: 'Readable, maintainable, and well-structured' },
                { icon: Zap, label: 'Performance', desc: 'Fast by default, optimised always' },
                { icon: Layers, label: 'Full Stack', desc: 'From database to UI and everything between' },
                { icon: ArrowRight, label: 'Delivery', desc: 'Shipping features that matter, iteratively' }
            ] as item}
                <div class="rounded-xl border border-border bg-card p-5">
                    <item.icon class="h-6 w-6 text-primary mb-3" />
                    <p class="font-semibold text-sm mb-1">{item.label}</p>
                    <p class="text-xs text-muted-foreground">{item.desc}</p>
                </div>
            {/each}
        </div>
    </div>
</section>

<!-- ===== CONTACT ===== -->
<section id="contact" class="max-w-6xl mx-auto px-6 py-24 text-center">
    <p class="text-sm font-semibold uppercase tracking-widest text-primary mb-3">Contact</p>
    <h2 class="text-4xl font-bold tracking-tight mb-4">Let's work together</h2>
    <p class="text-muted-foreground max-w-md mx-auto mb-10">
        Have a project in mind? I'd love to hear about it. Drop me an email or connect on LinkedIn.
    </p>
    <div class="flex flex-wrap gap-4 justify-center">
        {#if profile?.email}
        <a
            href="mailto:{profile.email}"
            class="inline-flex items-center gap-2 rounded-full bg-primary text-primary-foreground px-7 py-3 text-sm font-semibold hover:bg-primary/90 transition-all hover:-translate-y-0.5 hover:shadow-lg hover:shadow-primary/25"
        >
            Say hello →
        </a>
        {/if}
        {#if profile?.github_url}
        <a
            href={profile.github_url}
            target="_blank"
            rel="noopener"
            class="inline-flex items-center gap-2 rounded-full border border-border bg-background px-7 py-3 text-sm font-semibold hover:bg-muted transition-all hover:-translate-y-0.5"
        >
            <Github class="h-4 w-4" />
            GitHub
        </a>
        {/if}
    </div>
</section>
