import type { SystemActor } from "../../../documents/actor.svelte";

export type Speaker = ReturnType<typeof ChatMessage.getSpeaker>;

/**
 * Utility singleton for managing the current configuration of our roller
 */

export class RollerState {
    speaker: Speaker = $state({
        scene: null,
        token: null,
        actor: null,
        alias: "UNDEFINED"
    });
    actor = $derived(ChatMessage.getSpeakerActor(this.speaker)) as SystemActor | null;
}


class _GlobalRollerState extends RollerState {
    /** 
     * Is the roller currently visible?
     */
    visible: boolean = $state(false);

    // Summon it without an actor!
    show() {
        this.visible = true;
    }
}

export const GlobalRollerState = new _GlobalRollerState();