# Kaskasero

A 3D jeepney game that runs in the browser. Pick up riders, race them to their stops, and beat the clock.

- **Drive:** timed runs that earn money for new jeeps and upgrades
- **Race:** live races for the same riders, with an invite link, or against the computer
- **Free ride:** no timer

## Controls

| Action | Keyboard | Phone |
|---|---|---|
| Drive and steer | Arrow keys or WASD | Automatic gas, slide to steer |
| Brake, or drift in a turn | Space | Brake |
| Turbo | Shift | Turbo |
| Horn | H | Horn button |

## Run it

Everything is in `index.html`, with no build step. Serve the folder with any static server, for example `npx serve`.

## Multiplayer

Players connect browser to browser (WebRTC) and are introduced by PeerJS's free public server. To use your own
PeerJS server, fill in the `PEER` setting near the top of the multiplayer script in `index.html`.

Uses [three.js](https://threejs.org) r128 and [PeerJS](https://peerjs.com) 1.5.4.
