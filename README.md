# Kaskasero

A 3D jeepney game that runs in the browser. Pick up riders, race them to their stops, and beat the clock.

- **Drive:** timed runs that earn money for new jeeps and upgrades
- **Race:** live races for the same riders, with an invite link, or against the computer. A race starts when everyone in the room is ready, and if everyone else leaves, computer drivers take over
- **Free ride:** no timer

## The town

12 by 12 blocks with 19 places: Simbahan, Palengke, Munisipyo, Plaza, Eskwela, Ospital, Terminal, Pantalan, Parola, Court, Beach, Talon, Unibersidad, Mall, Istasyon, Bumbero, Bukid, Paliparan and Perya. Drive and Free ride use the whole town. Race riders stay in the 8 by 8 blocks around the town centre.

The town is dressed for Pasko: parols, Christmas lights, Simbang Gabi at the Simbahan, and bibingka and puto bumbong stalls. After the season, set `PASKO` to `false` in `index.html` to take it all down.

## Power-ups

Races only. Drive through a spinning parol to get one. You can hold one at a time; picking up another while holding one adds turbo instead.

| Power-up | What it does |
| --- | --- |
| Kape | A full turbo right now |
| Magneto | Riders hop on as you drive past, for 8 seconds |
| Anting-anting | Blocks attacks, shoves traffic aside and protects your combo, for 8 seconds |
| Doble pasahe | Your next fare pays double |
| Balat ng saging | A banana peel dropped behind you. Whoever hits it spins |
| Kwitis | A rocket that flies to the rival with the most pesos |
| Brownout | Rivals lose their map and arrow for 6 seconds |

## Controls

| Action | Keyboard | Phone |
|---|---|---|
| Drive and steer | Arrow keys or WASD | Automatic gas, slide to steer |
| Brake, or drift in a turn | Space | Brake |
| Turbo | Shift | Turbo |
| Use a power-up | E | Power-up button |
| Horn | H | Horn button |
| Pause, or go back one screen | Esc | Pause or Back button |
| Mic on or off (races) | V | Mic button |

## Run it

Everything is in `index.html`, with no build step. Serve the folder with any static server, for example `npx serve`.

## Multiplayer

Players connect browser to browser (WebRTC) and are introduced by PeerJS's free public server. To use your own
PeerJS server, fill in the `PEER` setting near the top of the multiplayer script in `index.html`.

Players only see others on the same version of the race rules and town. If you change either, raise `VER` in `index.html`.

### Voice chat

Players in the same race room can talk in the lobby, during the race and on the results screen. The mic is off until you turn it on, and turning it off releases it. Voices go straight from browser to browser and the game doesn't record them. Anyone with the room link can join and listen. Tap a player's name to mute them for yourself. The mic needs HTTPS (or `localhost`).

## Install and play offline

The game is a PWA. Open it once online, then use the Install button on the title screen (on iPhone and iPad: Share, then Add to Home Screen). After that, Drive, Free ride, the garage and races against the computer work without internet. Racing friends and voice chat need a connection.

`sw.js` keeps the offline copy. Updates to `index.html` arrive on the next visit while online. If you add or rename a file the game needs, add it to the list in `sw.js` and raise the number in `CACHE`.

Uses [three.js](https://threejs.org) r128 and [PeerJS](https://peerjs.com) 1.5.4, with the Bowlby One and Rubik fonts. Copies are in `vendor/`, with their licenses.
