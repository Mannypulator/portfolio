<!-- Public site layout: navbar + main content -->
<script lang="ts">
    import type { Profile } from '$lib/types';
    import { theme } from '$lib/theme.svelte';
    import { Sun, Moon, Menu, X } from 'lucide-svelte';
    import { Toaster } from '$lib/components/ui/sonner';

    let { children, data } = $props();
    let profile = $derived(data.profile as Profile | null);
    
    let scrolled = $state(false);
    let mobileOpen = $state(false);

    function onScroll() {
        scrolled = window.scrollY > 20;
    }

    function closeMenu() { mobileOpen = false; }
</script>

<svelte:window onscroll={onScroll} />

<!-- Navbar -->
<header class="fixed top-0 left-0 right-0 z-50 transition-all duration-300 {scrolled ? 'bg-background/80 backdrop-blur-md border-b border-border shadow-sm' : 'bg-transparent'}">
    <nav class="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">
        <!-- Logo -->
        <a href="/" class="text-lg font-bold tracking-tight hover:opacity-80 transition-opacity">
            {#if profile?.logo_url}
                <img src={profile.logo_url} alt={profile.name} class="h-8 w-8 rounded-full object-cover" />
            {:else}
                <span class="text-primary">{"<"}</span>{profile?.name ?? 'manny'}<span class="text-primary">{"/>"}</span>
            {/if}
        </a>

        <!-- Desktop nav -->
        <div class="hidden sm:flex items-center gap-6 text-sm font-medium">
            <a href="/#projects" class="text-muted-foreground hover:text-foreground transition-colors">Projects</a>
            <a href="/#about" class="text-muted-foreground hover:text-foreground transition-colors">About</a>
            <a href="/#contact" class="text-muted-foreground hover:text-foreground transition-colors">Contact</a>
            <button
                onclick={() => theme.toggle()}
                aria-label="Toggle theme"
                class="rounded-full p-2 hover:bg-muted transition-colors text-muted-foreground hover:text-foreground"
            >
                {#if theme.dark}<Sun class="h-4 w-4" />{:else}<Moon class="h-4 w-4" />{/if}
            </button>
        </div>

        <!-- Mobile controls -->
        <div class="flex sm:hidden items-center gap-2">
            <button onclick={() => theme.toggle()} aria-label="Toggle theme" class="rounded-full p-2 hover:bg-muted transition-colors text-muted-foreground">
                {#if theme.dark}<Sun class="h-4 w-4" />{:else}<Moon class="h-4 w-4" />{/if}
            </button>
            <button onclick={() => mobileOpen = !mobileOpen} aria-label="Toggle menu" class="rounded-full p-2 hover:bg-muted transition-colors text-muted-foreground">
                {#if mobileOpen}<X class="h-5 w-5" />{:else}<Menu class="h-5 w-5" />{/if}
            </button>
        </div>
    </nav>

    <!-- Mobile menu drawer -->
    {#if mobileOpen}
        <div class="sm:hidden border-t border-border bg-background/95 backdrop-blur-md px-6 py-4 flex flex-col gap-4 text-sm font-medium">
            <a href="/#projects" onclick={closeMenu} class="text-muted-foreground hover:text-foreground transition-colors py-1">Projects</a>
            <a href="/#about" onclick={closeMenu} class="text-muted-foreground hover:text-foreground transition-colors py-1">About</a>
            <a href="/#contact" onclick={closeMenu} class="text-muted-foreground hover:text-foreground transition-colors py-1">Contact</a>
        </div>
    {/if}
</header>

<main>
    {@render children()}
</main>

<!-- Footer -->
<footer class="border-t border-border mt-24">
    <div class="max-w-6xl mx-auto px-6 py-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-sm text-muted-foreground">
        <p>© {new Date().getFullYear()} {profile?.name ?? 'Manny'}. All rights reserved.</p>
        <div class="flex gap-4">
            {#if profile?.github_url}
                <a href={profile.github_url} target="_blank" rel="noopener" class="hover:text-foreground transition-colors">GitHub</a>
            {/if}
            {#if profile?.linkedin_url}
                <a href={profile.linkedin_url} target="_blank" rel="noopener" class="hover:text-foreground transition-colors">LinkedIn</a>
            {/if}
        </div>
    </div>
</footer>

<!-- Toast notifications -->
<Toaster richColors position="bottom-right" />
