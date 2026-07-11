/*
import type {
  ActionTrackerOptions,
  AutomationOptions,
  CombatTrackerAppearance,
  StatusIconConfigOptions,
} from "./module/settings";
import type { TerrainHeightToolsAPI } from "./types/terrain-height-tools";
*/

import type { SystemActor } from "./documents/actor.svelte";
import type { SystemItem } from "./documents/item.svelte";
import type { PlayerModel } from "./models/actors/player";
import type { GearModel } from "./models/items/gear.svelte";

declare module "fvtt-types" {

}

/*
class CustomActiveEffect<
  SubType extends ActiveEffect.SubType
> extends ActiveEffect<SubType> {
  ...
}

  */

declare module "fvtt-types/configuration" {
  interface SystemNameConfig {
    name: "MY_SYSTEM_ID";
  }

  interface SystemConfig {
    Item: {
      discriminate: "all";
    };
    Actor: {
      discriminate: "all";
    };
  }

  interface AssumeHookRan {
    ready: true;
  }

  // Things we have in window.game once `ready` fired
  interface ReadyGame {
    MY_SYSTEM_ID: Record<string, unknown>;
  }

  // Configuration options we supply to CONFIG
  interface CONFIG {
    // LancerInitiative: LancerInitiativeConfig<Game["system"]["id"]>;
  }

  interface DataModelConfig {
    Actor: {
      player: typeof PlayerModel;
    };
    Item: {
      gear: typeof GearModel;
    };
    ActiveEffect: {
      // upgrade: typeof UpgradeEffectModel,
      // npc_upgrade: typeof NpcUpgradeEffectModel
    },
    ChatMessage: {
      // basic_test: typeof BasicTestModel,
      // contested_test: typeof ContestedTestModel
    },
    Combatant: {
      //base: typeof LancerCombatantModel;
    };
  }

  interface ConfiguredActor<SubType extends Actor.SubType> {
    document: SystemActor<SubType>;
  }

  interface ConfiguredItem<SubType extends Item.SubType> {
    document: SystemItem<SubType>;
  }

  // interface ConfiguredActiveEffect<SubType extends ActiveEffect.SubType> {
    // document: SystemActi<SubType>
  // }

  interface ConfiguredChatMessage<SubType extends ChatMessage.SubType> {
    document: ChatMessage<SubType>;
  }

  interface FlagConfig {
    /*ChatMessage: {
      lancer: {
        attackData?: AttackFlag;
        damageData?: DamageFlag;
      };
    };*/
  }

  namespace Hooks {
    /*
    interface HookConfig {
      "lancer.statusesReady": () => boolean | void;
      "lancer.statusInitComplete": () => boolean | void;
    }
    */
  }

  interface SettingConfig {
    "MY_SYSTEM_ID.welcome": boolean,
    /*
    "lancer.actionManager": boolean;
    "lancer.actionManagerPlayersUse": boolean;
    "lancer.actionTracker": typeof ActionTrackerOptions;
    "lancer.attackSwitch": boolean;
    "lancer.autoCalcStructure": boolean;
    "lancer.autoOCHeat": boolean;
    "lancer.autoOKillHeat": boolean;
    "lancer.automationOptions": typeof AutomationOptions;
    "lancer.automationSwitch": boolean;
    "lancer.scanOutputs": string;
    "lancer.combat-tracker-appearance": typeof CombatTrackerAppearance;
    "lancer.combat-tracker-sort": boolean;
    "lancer.combatTrackerConfig": { sortTracker: boolean } | ClientSettings.Values["lancer.combatTrackerConfig"];
    "lancer.coreDataVersion": string;
    "lancer.dsnSetup": boolean;
    "lancer.floatingNumbers": boolean;
    "lancer.hideWelcome": boolean;
    "lancer.installedLCPs": { index: IContentPackManifest[] };
    "lancer.keepStockIcons": boolean;
    "lancer.squareGridDiagonals": "111" | "121" | "222" | "euc";
    "lancer.statusIconConfig": typeof StatusIconConfigOptions;
    "lancer.systemMigrationVersion": string;
    "lancer.tagConfig": Record<string, unknown>;
    "lancer.uiTheme": foundry.data.fields.StringField<{
      choices: {
        gms: "lancer.uiTheme.gms";
        gmsDark: "lancer.uiTheme.gmsDark";
        msmc: "lancer.uiTheme.msmc";
        horus: "lancer.uiTheme.horus";
        ha: "lancer.uiTheme.ha";
        ssc: "lancer.uiTheme.ssc";
        ipsn: "lancer.uiTheme.ipsn";
        gal: "lancer.uiTheme.gal";
      };
    }>;
    "lancer.pauseIcon": foundry.data.fields.StringField<{
      choices: {
        gms: "lancer.pauseIcon.gms";
        horus: "lancer.pauseIcon.horus";
        ha: "lancer.pauseIcon.ha";
        ssc: "lancer.pauseIcon.ssc";
        "ips-n": "lancer.pauseIcon.ipsn";
        albatross: "lancer.pauseIcon.albatross";
        aun: "lancer.pauseIcon.aun";
        barony: "lancer.pauseIcon.barony";
        horizon: "lancer.pauseIcon.horizon";
        ra: "lancer.pauseIcon.ra";
        sparri: "lancer.pauseIcon.sparri";
        voladores: "lancer.pauseIcon.voladores";
      };
    }>;
    // "lancer.warningFor120": boolean; // Old setting, currently unused.
    // "lancer.warningForBeta": boolean; // Old setting, currently unused.

    "dice-so-nice.enabledSimultaneousRollForMessage": boolean;

    "lancer-conditions.keepStockIcons": boolean;
    "lancer-conditions.cancerConditionsStatus": boolean;
    "lancer-conditions.cancerNPCTemplates": boolean;
    "lancer-conditions.hayleyConditionsStatus": boolean;
    "lancer-conditions.hayleyPC": boolean;
    "lancer-conditions.hayleyNPC": boolean;
    "lancer-conditions.hayleyUtility": boolean;
    "lancer-conditions.tommyConditionsStatus": boolean;
    */
  }
}
