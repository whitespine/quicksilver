# Quicksilver System Template for FoundryVTT

An generic system template for Svelte foundry systems

This system is compatible with v13+ only, as unfortunately v12's ui code was so painful I just did not want to deal with it.



# Everything below here might be useful for an actual system 

## Acknowledgements

Who might you thank?

## Installing

The package will (ideally) be available directly via the foundry vtt module installer, under the id `MY_SYSTEM_ID`.

Alternatively, it can be installed via the manifest url:

```
https://github.com/MY_GITHUB/MY_SYSTEM_ID/releases/latest/download/system.json
```

## Contributing

How might people contribute?

### Development

The project can be built and run locally via the following steps.
1. To link the developer build directory to the 

   `ln -s $(pwd)/dist /path/to/vtt/data/Data/systems/MY_SYSTEM_ID`
2. Perform an initial `npm ci` and `npm run build` to populate the dist directory.
   This will also need to be run to populate any asset files stored in the public directory,
   if you should ever change those.
3. As a start to setup, replace all instances of MY_SYSTEM_ID and MY_GITHUB with appropriate values
4. Then, to run the vite development server, edit `vite.config.js` to match whatever port you 
   are running foundry on on your local machine. 
   While running, all code changes should be hot (or at least lukewarm) reloaded in the vite proxy server.

#### Adding a new actor / item type
To add a new actor / item:
- Modify `public/template.json` to include it in the "Actor"."types" field
   - For biography and other rich text fields, augment "htmlFields"
- Modify `public/languages/en.json` to properly name the type in "TYPES"
- Add an appropriate new svelte component to `src/components/sheets`
  - This is what will be rendered in the sheet. Do whatever structure you like!
- Add a new sheet class to `src/sheets/ActorSheet.js` or `src/sheets/ItemSheet.js`
- Add proper registration of new sheet to `src/sheets/config.js`

#### Overriding a sidebar tab
To override a sidebar tab

#### Overriding combat logic
To override combat logic
- Follow above sidebar logic with the following caveats
  - 
- Edit `src/system.mjs` to no longer comment `CONFIG.ui.combat = CustomCombatTracker;`
- Edit `src/documents/token.js` to not comment out `_refreshTurnMarker`
- In the above, correct logic to properly decide when to / when not to show a turn marker



#### Registering a new socket event
   

### Suggested contributions

What do you need help with?