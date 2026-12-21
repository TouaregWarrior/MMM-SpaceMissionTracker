# MMM-SpaceMissionTracker

A [MagicMirror²](https://magicmirror.builders/) module by TouaregWarrior displaying selected spacecraft, elapsed mission time, Earth distance and mission milestones. Distance is calculated from NASA/JPL Horizons Earth-centred geometric position vectors.

## Example

![screenshot](MMM-SpaceMissionTracker.png)

## Features

- Automatic selection and rotation of spacecraft from a catalogue of 16 missions.
- Optional manual mission selection and randomisation.
- Elapsed mission time, destination and selected historical milestones.
- Calculated Earth distance, astronomical units and approximate one-way signal travel time.
- Bundled illustrative spacecraft graphics with configurable size.
- Configurable refresh and rotation intervals, rotation indicators and refresh timestamp.
- Cached readings when trajectory requests fail.

## Requirements

- A working MagicMirror² installation with Node.js 18 or newer.
- Internet access to NASA/JPL Horizons.
- No API key or runtime npm dependencies required.

## Installation

```bash
cd ~/MagicMirror/modules
git clone https://github.com/TouaregWarrior/MMM-SpaceMissionTracker.git
```

For a ZIP installation, extract the MMM-SpaceMissionTracker folder into `~/MagicMirror/modules`. Ensure the module JavaScript file is directly inside that folder. Add the configuration below and restart MagicMirror.

## Updating

```bash
cd ~/MagicMirror/modules/MMM-SpaceMissionTracker
git pull
```

Restart MagicMirror after updating. If your PM2 process is named `MagicMirror`, run `pm2 restart MagicMirror`; otherwise use your actual process name.

## Configuration

Add an entry to the existing `modules` array in `~/MagicMirror/config/config.js`. The default configuration automatically selects up to ten missions and rotates through them; no manual mission list is required.

### Minimal example

```js
{ 
  module: 'MMM-SpaceMissionTracker', 
  position: 'top_right' 
},
```

### Full example

```js
{
  module: 'MMM-SpaceMissionTracker',
  position: 'top_right',
  config: {
    width: "390px",
    header: "Space Mission Tracker",
    missions: [],
    maxMissions: 10,
    randomiseMissions: false,
    showGraphic: true,
    graphicSize: 85,
    showLaunchDate: false,
    updateInterval: 3600000,
    rotationInterval: 15000,
    showAU: true,
    showSignalTime: true,
    showMilestone: true,
    showUpdateTime: true,
    showIndicators: true,
    animationSpeed: 500
  }
},
```

## Configuration Options

| Option | Default | Description |
|---|---|---|
| width | `390px` | CSS width or numeric pixel width |
| header | `SPACE MISSION TRACKER` | Custom internal module heading |
| missions | [] | Automatic catalogue; optional ordered list of keys below |
| maxMissions | 10 | Maximum displayed missions; 0 means all |
| randomiseMissions | false | Shuffle candidates on each refresh |
| showGraphic | true | Show bundled illustrative spacecraft schematic |
| graphicSize | 85 | Graphic width in pixels (48–160) |
| showLaunchDate | false | Display launch date in UK date format |
| updateInterval | 3600000 | Fetch interval in milliseconds; minimum 300000 |
| rotationInterval | 15000 | Rotation interval in milliseconds; minimum 3000 |
| showAU | true | Show astronomical units |
| showSignalTime | true | Show approximate one-way light travel time |
| showMilestone | true | Show selected historical milestone |
| showUpdateTime | true | Show last completed refresh time in brackets (HH:MM:SS) |
| showIndicators | true | Show rotation dots |
| animationSpeed | 500 | DOM transition duration in milliseconds |

## Supported mission catalogue

| Key | Mission |
|---|---|
| `voyager1` | Voyager 1 |
| `voyager2` | Voyager 2 |
| `newHorizons` | New Horizons |
| `parker` | Parker Solar Probe |
| `solarOrbiter` | Solar Orbiter |
| `jwst` | James Webb Space Telescope |
| `europa` | Europa Clipper |
| `juice` | JUICE |
| `psyche` | Psyche |
| `lucy` | Lucy |
| `bepicolombo` | BepiColombo |
| `osiris` | OSIRIS-APEX |
| `hera` | Hera |
| `marsExpress` | Mars Express |
| `mro` | Mars Reconnaissance Orbiter |
| `hope` | Hope |

To select specific missions, set `missions` to an ordered list of catalogue keys, for example:

```js
missions: ["voyager1", "voyager2", "newHorizons", "jwst"],
maxMissions: 4,
randomiseMissions: false
```

Use `missions: []` to restore automatic selection. Set `maxMissions: 0` to remove the mission limit.

Automatic selection skips unavailable trajectories, using cached readings when possible; if all fail, mission details remain visible without distances. Manual selection retains unavailable missions. Catalogue membership does not guarantee current operational status or live ephemeris coverage. Graphics are original simplified schematics, not photographs or engineering-accurate drawings.

## Data Sources

[JPL Horizons API](https://ssd-api.jpl.nasa.gov/doc/horizons.html) supplies ephemerides, not live telemetry. Availability depends on spacecraft trajectory coverage. Requests are sequential and cached in memory; a failed request preserves the previous reading and labels it cached. Without a previous reading, distance is unavailable. The header time is the completed refresh time, not necessarily the epoch of every reading. Signal time is a geometric approximation, not a communications schedule. Mission launch dates, agencies, destinations and selected historical milestones are maintained manually in `missions.js`; milestones are not a live news feed or necessarily the latest event. The selected spacecraft are not automatically checked for operational status. Unknown mission keys are ignored.

## Troubleshooting

| Symptom | Suggested action |
|---|---|
| Module does not load | Check the module directory, configuration syntax and Node.js version. |
| Distance unavailable | Check internet connectivity and Horizons trajectory coverage. Some missions may not have available ephemerides. |
| Reading marked cached | A refresh request failed; the previous reading is being retained. |
| Fewer missions than expected | Check `maxMissions`, configured mission keys and trajectory availability. |
| Rotation appears slow | Check `rotationInterval` and whether more than one mission is available. |
| Graphic missing | Check `showGraphic` and that the bundled module files are present. |

## Notifications

No public MagicMirror notifications are used. Internal socket notifications handle data requests and responses.

## Development

`npm test` runs syntax checks and offline parser tests. No installation is needed.

## Support

If you find this module useful, please consider buying me a coffee to support its continued development.

All my MagicMirror modules are developed and maintained in my spare time.

[![Buy Me a Coffee](https://cdn.buymeacoffee.com/buttons/v2/default-yellow.png)](https://buymeacoffee.com/touaregwarrior)

For bug reports and suggestions, use [GitHub Issues](https://github.com/TouaregWarrior/MMM-SpaceMissionTracker/issues).

## License

[MIT](LICENSE.md)

## Changelog

See [CHANGELOG.md](CHANGELOG.md).
