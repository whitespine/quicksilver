<script>
    import NPCViewSheet from "./NPCViewSheet.svelte";
    import NPCEditSheet from "./NPCEditSheet.svelte";
    let { edit = false, context, app } = $props();
</script>

{#if edit}
    <NPCViewSheet {app} {context} />
{:else}
    <NPCEditSheet {app} {context} />
{/if}
