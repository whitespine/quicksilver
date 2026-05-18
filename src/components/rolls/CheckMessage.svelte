<script>
    import Die from "./Die.svelte";
    import RollingDie from "./RollingDie.svelte";
    import { suspense, inSuspense } from "../../utils/suspense.svelte";

    /** @import { CheckMessageData  } from "../../utils/roll" */

    let { message } = $props();

    /** @type {CheckMessageData} */
    let roll_data = $derived(message.MY_SYSTEM_ID);

    /** Reconstructed roll from the message
     * @type {Roll}
     */
    let roll = $derived(message.rolls[0]);

    /** The values on our d6's
     * @type {number[]}
     */
    let die_results = $derived(roll.dice[0].results);

    /** The sum total of + or - to the roll
     * @type {number}
     */
    let modifiers = $derived(roll.total - roll.dice[0].total); // Dumb hack, won't work in most cases


    // Modify this roll to have a flipped doomcoin. DSN integrated
    async function pushRoll() {
        // Just reroll it
        let roll = await new Roll(roll_data.params.formula).roll();
        // TODO - make this work properly
        await game.messages.get(message.id).update({
            rolls: [roll],
            [`flags.${game.system.id}.suspense`]: suspense(doomcoin),
        });
    }
</script>

<div class="MY_SYSTEM_ID dice">
    {#each die_results as die}
        {#if inSuspense(roll_data.roll_suspense)}
            <RollingDie />
        {:else}
            <Die value={die.result} discarded={die.discarded} />
        {/if}
    {/each}
    <span>+</span>
    <span>{modifiers}</span>
    <span>→</span>
    <span class={["result", { rolling: inSuspense(roll_data.roll_suspense) }]}> {roll.total} </span>
</div>
{#if !inSuspense(roll_data.roll_suspense)}
    <div class="MY_SYSTEM_ID results">
        {#each entries_to_show as [result_key, result_entry]}
            <div class="result-key">
                {#if result_key == "crest"}
                    <img class="critical" src={crest} alt="Crest" />
                {:else if result_key == "skull"}
                    <img class="critical" src={skull} alt="Skull" />
                {:else}
                    <span>
                        {result_key.toLocaleUpperCase()}
                    </span>
                {/if}
            </div>
            <div class={{ chosen: (final_result_key == result_key) && !inSuspense(roll_data.coin_suspense) }}>
                <p>
                    <span class="label">{result_entry.label}.</span>
                    <span>{result_entry.text}</span>
                </p>
            </div>
        {/each}
    </div>
{/if}

<style lang="scss">
    h2 {
        display: flex;
        flex-direction: row;

        span {
            flex: 1;
        }

        .doomcoin {
            justify-self: flex-end;

            &.unflipped {
                cursor: pointer;
            }

            &.flipped {
                width: 1em;
                height: 1em;
            }
        }
    }

    .dice {
        display: flex;
        flex-direction: row;

        .rolling.result {
            opacity: 0%;
        }

        span {
            font-size: x-large;
            font-weight: bold;
            padding-inline: 5px;
        }
    }

    .results {
        display: grid;
        grid-template: 1fr / 70px 1fr;
        //align-items: center;
        align-content: center;
        background-color: black;
        gap: 1px;

        // Force critical icons to be centered
        div {
            height: 100%;
            width: 100%;
            background-color: white;
            padding: 5px;
            display: flex;
            align-items: center;
            &.result-key {
                justify-content: center;
            }

            .label {
                font-weight: bold;
            }

            .critical {
                width: 2em;
                height: 2em;
            }
        }

        .chosen {
            background-color: gray;
        }
    }
</style>
