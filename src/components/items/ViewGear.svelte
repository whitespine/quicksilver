<script>
    let { item, edit = false } = $props();
    import DeleteButton from "../fields/DeleteButton.svelte";
    import EditButton from "../fields/EditButton.svelte";
    import Portrait from "../fields/Portrait.svelte";
</script>

<div class="example-item">
    <Portrait doc={item} {edit} height="48px" />
    <div class="body">
        <h2>{item.name}</h2>
    </div>
    {#if edit}
        <EditButton doc={item} />
        <DeleteButton doc={item} />
    {/if}
</div>

<style lang="scss">
    .example-item {
        width: 100%;
        display: flex;
        flex-direction: row;
        align-items: center;

        .body {
            flex: 1;
            height: 100%;

            p {
                margin: 0px;
            }
        }

        border: 1px solid black;
        padding-right: 5px;
    }
</style>
