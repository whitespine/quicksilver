<script>
    import {  formulaFor, rollCheck } from "../../utils/roll";
    import Incrementer from "../fields/Incrementer.svelte";

    /** @import {RollerApp} from "../../apps/roller.svelte" */

    /**
     * @type {({ app: RollerApp })}
     */
    let { app } = $props();

    let difficulty = $state(5);
    let bonus = $state(0);

    // Roll handler
    async function roll(mode) {
        let formula = formulaFor(mode, bonus);
        rollCheck({ difficulty, formula }).then((result) => {
            if (app.callback) app.callback(result.message);
        });
        app.close();
    }
</script>

<div class="MY_SYSTEM_ID">
    <h1>Roll Check</h1>
    <div class="difficulty">
        <span>Difficulty:</span>
        <Incrementer
            type="number"
            name="difficulty"
            min="0"
            bind:value={difficulty}
        />
    </div>
    <div class="bonus">
        <span>Bonus:</span>
        <Incrementer
            type="number"
            name="bonus"
            min="0"
            bind:value={bonus}
        />
    </div>
    <div class="roll-buttons">
        <button onclick={() => roll("disadvantage")}> Disadvantage </button>
        <button onclick={() => roll("standard")}> Standard </button>
        <button onclick={() => roll("advantage")}> Advantage </button>
    </div>
</div>

<style lang="scss">
    .container {
        background-color: white;
        border: solid black 1px;
        padding: 5px;
        margin-right: 10px;
        display: flex;
        flex-direction: column;
        z-index: calc(var(--z-index-ui) + 10);
        pointer-events: all;
        color: black;
        margin: -1rem;
    }
</style>
