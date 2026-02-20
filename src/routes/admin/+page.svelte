<script lang="ts">
	import { Button } from '$lib/components/ui/button';
	import * as Card from '$lib/components/ui/card';
	import { Plus } from 'lucide-svelte';

	let { data } = $props();
	let { totalProjects, thisMonthProjects, lastMonthProjects } = $derived(data.stats);
	let monthDiff = $derived(thisMonthProjects - lastMonthProjects);
</script>

<div class="flex items-center justify-between">
	<h1 class="text-lg font-semibold md:text-2xl">Dashboard</h1>
	<Button href="/admin/projects/new">
		<Plus class="mr-2 h-4 w-4" />
		Add Project
	</Button>
</div>

<div class="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
	<Card.Root>
		<Card.Header class="flex flex-row items-center justify-between space-y-0 pb-2">
			<Card.Title class="text-sm font-medium">Total Projects</Card.Title>
		</Card.Header>
		<Card.Content>
			<div class="text-2xl font-bold">{totalProjects}</div>
			<p class="text-xs text-muted-foreground">
				{monthDiff >= 0 ? '+' : ''}{monthDiff} from last month
			</p>
		</Card.Content>
	</Card.Root>
	<!-- Add more stats here -->
</div>

<div class="grid gap-4 md:gap-8 lg:grid-cols-2 xl:grid-cols-3">
	<!-- Recent Projects List or Quick Actions -->
</div>
