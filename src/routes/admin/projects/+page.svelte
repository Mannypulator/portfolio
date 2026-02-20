<script lang="ts">
    import { Button } from '$lib/components/ui/button';
    import * as Table from '$lib/components/ui/table';
    import * as AlertDialog from '$lib/components/ui/alert-dialog';
    import { Plus, Pencil, Trash2, Loader2 } from 'lucide-svelte';
    import { enhance } from '$app/forms';
    import type { Project } from '$lib/types';

    let { data } = $props();
    let projects = $derived(data.projects);
    let deletingId = $state<string | null>(null);
    let pendingDeleteId = $state<string | null>(null);
    let confirmOpen = $state(false);

    const handleDelete = (id: string) => () => {
        deletingId = id;
        return async ({ update }: { update: () => Promise<void> }) => {
            await update();
            deletingId = null;
        };
    };

    const openConfirm = (id: string) => {
        pendingDeleteId = id;
        confirmOpen = true;
    };
</script>

<div class="flex items-center justify-between">
    <h1 class="text-2xl font-semibold">Projects</h1>
    <Button href="/admin/projects/new">
        <Plus class="mr-2 h-4 w-4" />
        Add Project
    </Button>
</div>

<div class="mt-6 rounded-md border bg-card">
    <Table.Root>
        <Table.Header>
            <Table.Row>
                <Table.Head class="w-[100px]">Image</Table.Head>
                <Table.Head>Title</Table.Head>
                <Table.Head class="hidden md:table-cell">Stack</Table.Head>
                <Table.Head class="hidden sm:table-cell">Status</Table.Head>
                <Table.Head class="text-right">Actions</Table.Head>
            </Table.Row>
        </Table.Header>
        <Table.Body>
            {#if projects.length === 0}
                <Table.Row>
                    <Table.Cell colspan={5} class="h-24 text-center">
                        No projects found.
                    </Table.Cell>
                </Table.Row>
            {:else}
                {#each projects as project}
                    <Table.Row>
                        <Table.Cell>
                            {#if project.cover_image}
                                <img
                                    src={project.cover_image}
                                    alt={project.title}
                                    class="aspect-square w-12 rounded-md object-cover bg-muted"
                                />
                            {:else}
                                <div class="flex aspect-square w-12 items-center justify-center rounded-md bg-muted">
                                    <span class="text-xs text-muted-foreground">No img</span>
                                </div>
                            {/if}
                        </Table.Cell>
                        <Table.Cell class="font-medium">
                            <div>{project.title}</div>
                            <div class="text-xs text-muted-foreground md:hidden">{project.slug}</div>
                        </Table.Cell>
                        <Table.Cell class="hidden md:table-cell">
                           <div class="flex flex-wrap gap-1">
                                {#if project.stack}
                                    {#each project.stack.slice(0, 3) as tech}
                                        <span class="inline-flex items-center rounded-full border px-2 py-0.5 text-xs font-semibold text-foreground">
                                            {tech}
                                        </span>
                                    {/each}
                                    {#if project.stack.length > 3}
                                        <span class="text-xs text-muted-foreground">+{project.stack.length - 3}</span>
                                    {/if}
                                {/if}
                           </div>
                        </Table.Cell>
                        <Table.Cell class="hidden sm:table-cell">
                            {#if project.featured}
                                <span class="inline-flex items-center rounded-full bg-primary/10 px-2 py-0.5 text-xs font-medium text-primary">
                                    Featured
                                </span>
                            {/if}
                        </Table.Cell>
                        <Table.Cell class="text-right">
                            <div class="flex justify-end gap-2">
                                <Button variant="ghost" size="icon" href="/admin/projects/{project.id}/edit">
                                    <Pencil class="h-4 w-4" />
                                    <span class="sr-only">Edit</span>
                                </Button>
                                <Button
                                    variant="ghost"
                                    size="icon"
                                    class="text-destructive hover:bg-destructive/10 hover:text-destructive"
                                    onclick={() => openConfirm(project.id)}
                                    disabled={deletingId === project.id}
                                >
                                    {#if deletingId === project.id}
                                        <Loader2 class="h-4 w-4 animate-spin" />
                                    {:else}
                                        <Trash2 class="h-4 w-4" />
                                    {/if}
                                    <span class="sr-only">Delete</span>
                                </Button>
                            </div>
                        </Table.Cell>
                    </Table.Row>
                {/each}
            {/if}
        </Table.Body>
    </Table.Root>
</div>


<!-- Confirmation Dialog -->
<AlertDialog.Root bind:open={confirmOpen}>
    <AlertDialog.Content>
        <AlertDialog.Header>
            <AlertDialog.Title>Delete Project?</AlertDialog.Title>
            <AlertDialog.Description>
                This action cannot be undone. The project will be permanently deleted.
            </AlertDialog.Description>
        </AlertDialog.Header>
        <AlertDialog.Footer>
            <AlertDialog.Cancel onclick={() => confirmOpen = false}>Cancel</AlertDialog.Cancel>
            <form
                action="?/delete"
                method="POST"
                use:enhance={handleDelete(pendingDeleteId ?? '')}
            >
                <input type="hidden" name="id" value={pendingDeleteId} />
                <Button
                    type="submit"
                    class="bg-destructive hover:bg-destructive/90 text-white w-full"
                    onclick={() => confirmOpen = false}
                >
                    {#if deletingId === pendingDeleteId && deletingId !== null}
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
