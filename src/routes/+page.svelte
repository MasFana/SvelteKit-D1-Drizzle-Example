<script lang="ts">
    import type { PageProps } from './$types';
    import { enhance } from '$app/forms';

    let { data }:PageProps = $props();
    let text = $state('');
    let editingId = $state<string | null>(null);
    let editText = $state('');

    function startEdit(todo: { id: string, text: string | null }) {
        editingId = todo.id;
        editText = todo.text || '';
    }

    function cancelEdit() {
        editingId = null;
        editText = '';
    }
</script>

<div class="min-h-screen bg-cyan-50 p-4 md:p-8 font-mono">
    <div class="max-w-2xl mx-auto">
        <header class="mb-12 text-center">
            <h1 class="text-4xl md:text-6xl font-black uppercase tracking-tighter bg-yellow-400 inline-block px-4 py-2 border-4 border-black shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] -rotate-1">
                CRUD
            </h1>
        </header>

        <!-- Create Form -->
        <section class="bg-white p-6 border-4 border-black shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] mb-12">
            <h2 class="text-2xl font-black mb-4 uppercase italic">Add New Entry</h2>
            <form method="POST" action="?/create" use:enhance={() => {
                return async ({ update }) => {
                    await update();
                    text = '';
                };
            }} class="flex flex-col gap-4">
                <input 
                    type="text" 
                    name="text" 
                    bind:value={text} 
                    placeholder="Wha'cha thinkin'?" 
                    class="border-4 border-black p-3 text-lg font-bold focus:bg-yellow-50 outline-none"
                    required
                />
                <button type="submit" class="bg-rose-400 hover:bg-rose-500 text-black font-black py-3 px-6 border-4 border-black shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] active:shadow-none active:translate-x-1 active:translate-y-1 transition-all uppercase text-xl">
                    Post It!
                </button>
            </form>
        </section>

        <!-- List -->
        <div class="grid gap-8">
            {#each data.todos as todo (todo.id)}
                <article class="bg-white border-4 border-black shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] overflow-hidden">
                    {#if editingId === todo.id}
                        <div class="p-6 bg-yellow-100">
                            <form method="POST" action="?/update" use:enhance={() => {
                                return async ({ update }) => {
                                    await update();
                                    editingId = null;
                                };
                            }} class="flex flex-col gap-4">
                                <input type="hidden" name="id" value={todo.id} />
                                <input 
                                    type="text" 
                                    name="text" 
                                    bind:value={editText} 
                                    class="border-4 border-black p-3 text-lg font-bold focus:bg-white outline-none"
                                    required
                                />
                                <div class="flex gap-2 text-sm">
                                    <button type="submit" class="flex-1 bg-green-400 font-bold py-2 border-4 border-black shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] active:shadow-none active:translate-x-1 active:translate-y-1 transition-all uppercase">
                                        Save
                                    </button>
                                    <button type="button" onclick={cancelEdit} class="flex-1 bg-gray-300 font-bold py-2 border-4 border-black shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] active:shadow-none active:translate-x-1 active:translate-y-1 transition-all uppercase">
                                        Oops, Nevermind
                                    </button>
                                </div>
                            </form>
                        </div>
                    {:else}
                        <div class="p-6">
                            <p class="text-xl font-bold mb-4">{todo.text}</p>
                            <div class="flex gap-4">
                                <button 
                                    onclick={() => startEdit(todo)} 
                                    class="bg-cyan-400 hover:bg-cyan-500 font-bold py-2 px-4 border-2 border-black shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] active:shadow-none active:translate-x-1 active:translate-y-1 transition-all uppercase text-sm"
                                >
                                    Edit
                                </button>
                                <form method="POST" action="?/delete" use:enhance>
                                    <input type="hidden" name="id" value={todo.id} />
                                    <button type="submit" class="bg-orange-400 hover:bg-orange-500 font-bold py-2 px-4 border-2 border-black shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] active:shadow-none active:translate-x-1 active:translate-y-1 transition-all uppercase text-sm">
                                        Delete
                                    </button>
                                </form>
                            </div>
                        </div>
                    {/if}
                </article>
            {/each}

            {#if data.todos.length === 0}
                <div class="text-center p-12 border-4 border-black border-dashed bg-white/50">
                    <p class="text-2xl font-black uppercase text-gray-400 italic">No entries yet... Boring!</p>
                </div>
            {/if}
        </div>
    </div>
</div>

