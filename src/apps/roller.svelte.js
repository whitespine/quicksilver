import Roller from "../components/rolls/Roller.svelte";
import { MY_SYSTEM_CONSTS } from "../consts";
import { SvelteApplicationMixin } from "../overrides/svelte_mixin.svelte";
import { onlineOwners } from "../utils/ownership";

export class RollerApp extends SvelteApplicationMixin(foundry.applications.api.ApplicationV2) {
    /**  The actor used to summon this roller app
     * @type {Actor} 
     */
    actor;

    constructor(actor, options = {}) {
        if (!(actor instanceof Actor)) {
            throw new TypeError("Provided actor must be an actor");
        }
        super(foundry.utils.mergeObject({
            window: {
                title: `Check: ${actor.name}`
            }
        }, options));
        this.actor = actor;
        this.callback = options.callback;
    }

    static DEFAULT_OPTIONS = {
        classes: ["MY_SYSTEM_ID"],
        svelte: {
            component: Roller
        },
        position: {
            // width: 400,
            // height: "auto"
        }
    }

    /**
     * @param {Actor} actor The actor this roll should be done as
     * @param {object} options Options to include
     * @returns {Promise<ChatMessage | AttackFlow | null>} The ChatMessage/AttackFlow if one is created, null otherwise
     */
    static prompt(actor, options = {}) {
        return new Promise((succ) => {
            let app = new RollerApp(actor, {
                ...options,
                callback: succ
            });
            app.render({ force: true });
        });
    }
}