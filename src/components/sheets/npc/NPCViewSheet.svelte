<script>
    import { stop } from "../../../utils/handlers";
    let { app, context } = $props();
    let actor = $derived(context.actor);
    let edit = $derived(app.isEditable);
</script>

<div class="frame-body">
    <div class="header">
        <div class="identity">
            <h1>{context.actor.name}</h1>
            {#if edit}
                <button onclick={(e) => (stop(e), app.toggleEdit())}>Edit</button>
            {/if}
        </div>
    </div>
</div>

<style lang="scss" module>
    .frame-body {
        display: flex;
        flex-direction: column;
        align-items: center;

        .header {
            width: 100%;
            display: flex;
            flex-direction: row;
            border-bottom: solid black 2px;
            align-items: center;

            .identity {
                flex-grow: 1;
                display: flex;
                flex-direction: column;
                align-items: center;
                .traits {
                    display: flex;
                    flex-direction: row;
                    flex-wrap: wrap;
                    justify-content: center;
                    padding-bottom: 10px;

                    span {
                        margin-left: 2px;
                        margin-right: 2px;
                    }
                }
            }
        }
    }
</style>
