<script lang="ts">
	import { page } from '$app/stores';
	import { Button } from '$lib/components/ui/button';
	import * as Sheet from '$lib/components/ui/sheet';
	import * as DropdownMenu from '$lib/components/ui/dropdown-menu';
	import * as Avatar from '$lib/components/ui/avatar';
	import { Toaster } from '$lib/components/ui/sonner';
	import { Menu, LayoutDashboard, FolderKanban, LogOut, User, Sun, Moon } from 'lucide-svelte';
	import { theme } from '$lib/theme.svelte';

	let { children, data } = $props();

	const navItems = [
		{ href: '/admin', label: 'Dashboard', icon: LayoutDashboard },
		{ href: '/admin/projects', label: 'Projects', icon: FolderKanban },
		{ href: '/admin/profile', label: 'Profile', icon: User }
	];

	// Simple logout via form action or just clearing cookie manually?
	// SvelteKit actions are better. But for now a simple link to logout route.
</script>

<div class="flex min-h-screen w-full flex-col bg-muted/40">
	<aside
		class="fixed inset-y-0 left-0 z-10 hidden w-14 flex-col border-r bg-background sm:flex lg:w-64"
	>
		<div class="flex h-14 items-center border-b px-4 lg:h-[60px] lg:px-6">
			<a href="/admin" class="flex items-center gap-2 font-semibold">
				<span class="">Portfolio Admin</span>
			</a>
		</div>
		<nav class="flex flex-col gap-4 px-2 py-4">
			{#each navItems as item}
				<a
					href={item.href}
					class="flex items-center gap-3 rounded-lg px-3 py-2 text-muted-foreground transition-all hover:text-primary {$page
						.url.pathname === item.href
						? 'bg-muted text-primary'
						: ''}"
				>
					<item.icon class="h-4 w-4" />
					<span class="hidden lg:inline">{item.label}</span>
				</a>
			{/each}
		</nav>
	</aside>
	<div class="flex flex-col sm:gap-4 sm:py-4 sm:pl-14 lg:pl-64">
		<header
			class="sticky top-0 z-30 flex h-14 items-center gap-4 border-b bg-background px-4 sm:static sm:h-auto sm:border-0 sm:bg-transparent sm:px-6"
		>
			<Sheet.Root>
				<Sheet.Trigger>
					{#snippet child({ props })}
						<Button {...props} variant="outline" size="icon" class="sm:hidden">
							<Menu class="h-5 w-5" />
							<span class="sr-only">Toggle Menu</span>
						</Button>
					{/snippet}
				</Sheet.Trigger>
				<Sheet.Content side="left" class="sm:max-w-xs">
					<nav class="grid gap-6 text-lg font-medium">
						<a
							href="/admin"
							class="group flex h-10 w-10 shrink-0 items-center justify-center gap-2 rounded-full bg-primary text-lg font-semibold text-primary-foreground md:text-base"
						>
							<span class="sr-only">Portfolio Admin</span>
						</a>
						{#each navItems as item}
							<a
								href={item.href}
								class="flex items-center gap-4 px-2.5 text-muted-foreground hover:text-foreground {$page
									.url.pathname === item.href
									? 'text-foreground'
									: ''}"
							>
								<item.icon class="h-5 w-5" />
								{item.label}
							</a>
						{/each}
					</nav>
				</Sheet.Content>
			</Sheet.Root>
			<div class="relative ml-auto flex-1 md:grow-0"></div>
			<!-- Theme toggle -->
			<Button variant="ghost" size="icon" onclick={() => theme.toggle()} aria-label="Toggle theme">
				{#if theme.dark}
					<Sun class="h-4 w-4" />
				{:else}
					<Moon class="h-4 w-4" />
				{/if}
			</Button>
			<DropdownMenu.Root>
				<DropdownMenu.Trigger>
					{#snippet child({ props })}
						<Button {...props} variant="secondary" size="icon" class="rounded-full">
							<Avatar.Root>
								<Avatar.Image src="" alt="Admin" />
								<Avatar.Fallback>AD</Avatar.Fallback>
							</Avatar.Root>
							<span class="sr-only">Toggle user menu</span>
						</Button>
					{/snippet}
				</DropdownMenu.Trigger>
				<DropdownMenu.Content align="end">
					<DropdownMenu.Label>My Account</DropdownMenu.Label>
					<DropdownMenu.Separator />
					<DropdownMenu.Item>Settings</DropdownMenu.Item>
					<DropdownMenu.Separator />
					<form action="/logout" method="POST">
						<DropdownMenu.Item>
							<button type="submit" class="w-full text-left">Logout</button>
						</DropdownMenu.Item>
					</form>
				</DropdownMenu.Content>
			</DropdownMenu.Root>
		</header>
		<main class="grid flex-1 items-start gap-4 p-4 sm:px-6 sm:py-0 md:gap-8">
			{@render children()}
		</main>
	</div>
</div>
<Toaster richColors position="bottom-right" />
