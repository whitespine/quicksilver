<script lang="ts">
    import CheckMessage from "./message/CheckMessage.svelte";
    let { message } = $props();
</script>

{#if message.type == "check"}
    <CheckMessage {message} />
{:else}
    <div>
        Unsupported message type {message.type}
    </div>
{/if}