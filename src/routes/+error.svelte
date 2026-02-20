<script>
    import { page } from '$app/stores';
</script>

<svelte:head>
    <title>{$page.status} – Page not found</title>
</svelte:head>

<div class="min-h-screen flex items-center justify-center bg-background px-6">
    <div class="text-center max-w-md">
        <p class="text-8xl font-black text-primary/30 leading-none mb-4">404</p>
        <h1 class="text-3xl font-bold tracking-tight mb-3">Page not found</h1>
        <p class="text-muted-foreground mb-8">
            Sorry, the page you're looking for doesn't exist or has been moved.
        </p>
        <a
            href="/"
            class="inline-flex items-center gap-2 rounded-full bg-primary text-primary-foreground px-6 py-2.5 text-sm font-semibold hover:bg-primary/90 transition-all hover:-translate-y-0.5"
        >
            ← Back home
        </a>
    </div>
</div>
