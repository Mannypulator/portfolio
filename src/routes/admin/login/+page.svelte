<script lang="ts">
	import { enhance } from '$app/forms';
	import { Button } from '$lib/components/ui/button';
	import { Input } from '$lib/components/ui/input';
	import { Label } from '$lib/components/ui/label';
	import * as Card from '$lib/components/ui/card';
	import { Loader2 } from 'lucide-svelte';

	let { form } = $props();
	let loading = $state(false);

	const handleLogin = () => {
		loading = true;
		return async ({ update }: { update: () => Promise<void> }) => {
			await update();
			loading = false;
		};
	};
</script>

<div class="flex min-h-screen items-center justify-center bg-gray-100 dark:bg-gray-900">
	<Card.Root class="w-full max-w-md">
		<Card.Header>
			<Card.Title>Admin Login</Card.Title>
			<Card.Description>Enter your credentials to access the dashboard.</Card.Description>
		</Card.Header>
		<Card.Content>
			<form method="POST" use:enhance={handleLogin} class="space-y-4">
				<div class="space-y-2">
					<Label for="username">Email</Label>
					<Input type="email" id="username" name="username" placeholder="admin@example.com" required />
				</div>
				<div class="space-y-2">
					<Label for="password">Password</Label>
					<Input type="password" id="password" name="password" required />
				</div>
				
				{#if form?.incorrect}
					<p class="text-sm text-red-500">Invalid username or password.</p>
				{/if}
				{#if form?.missing}
					<p class="text-sm text-red-500">Please fill in all fields.</p>
				{/if}

				<Button type="submit" class="w-full" disabled={loading}>
					{#if loading}
						<Loader2 class="mr-2 h-4 w-4 animate-spin" />
						Signing in…
					{:else}
						Sign In
					{/if}
				</Button>
			</form>
		</Card.Content>
	</Card.Root>
</div>
