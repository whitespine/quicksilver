import './system.scss';
import { setupSettings } from './settings';
import { MY_SYSTEM_CONSTS } from './consts';
import { initCalendar } from './integrations/calendar/calendar';
import { setupModels } from './models/config';
import { initCombatSettings, setupDocuments } from './documents/config';
import { retry, sleep } from './utils/time';
import { mount } from 'svelte';
import RollerButton from "./components/rolls/HotbarButton.svelte";
import { CustomCombatTracker } from './overrides/CustomCombatTracker.svelte';
import { CustomChatMessage } from './overrides/CustomChatMessage.svelte';
import { SystemActor } from './documents/actor.svelte';
import { SystemItem } from './documents/item.svelte';
import { SystemTokenDocument } from './documents/token';
import { setupSheets } from './sheets/config';
import { AttackFlowApp } from './apps/dodge_prompt.svelte';
import { injectAllCoreDocumentsReactivity, injectEmbeddedCollectionsReactivity } from './utils/reactor.svelte';
import { initSockets } from './utils/socket.svelte';

Hooks.once('init', async function () {
  console.log("Initializing MY_SYSTEM_CONSTS RPG")
  injectAllCoreDocumentsReactivity();
  injectEmbeddedCollectionsReactivity();
  setupDocuments();
  setupModels();
  setupSettings();
  setupSheets();
  // CONFIG.ui.combat = CustomCombatTracker;
  // CONFIG.debug.hooks = true;

  // Also setup a MY_SYSTEM_ID namespace for macros to use
  game.MY_SYSTEM_ID = {
    combat: {},
    documents: {
      actor: SystemActor,
      item: SystemItem,
      message: CustomChatMessage,
      token: SystemTokenDocument
    },
    apps: {
      attack: AttackFlowApp
    },
    calendar: {
      init: initCalendar
    }
  };
});


// Init sockets
Hooks.once("ready", async function () {
  initSockets();
});

// HMR reload of various components
if (import.meta.hot) {
  /*
  import.meta.hot.accept("./hooks/hotbar.mjs", module => {
    Hooks.off("hotbarDrop", hot_hooks.hotbar);
    hot_hooks.hotbar = Hooks.on("hotbarDrop", module.onHotbarDrop);
  });
  */
}

Hooks.on('renderHotbar', function (_hotbar, element, _what, _meta) {
  let ui_bottom = document.querySelector("#hotbar");
  mount(RollerButton, {
    target: ui_bottom
  });
});

