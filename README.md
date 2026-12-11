# MMM-SpaceMissionTracker

A MagicMirror² module displaying selected spacecraft, elapsed mission time, Earth distance and mission milestones. Distance is calculated from NASA/JPL Horizons Earth-centred geometric position vectors. No API key or runtime npm dependencies are required. Requires Node.js 18 or newer.

![screenshot](MMM-SpaceMissionTracker.png)

## Installation

```bash
cd ~/MagicMirror/modules
git clone https://github.com/TouaregWarrior/MMM-SpaceMissionTracker.git
```

For a ZIP installation, extract the MMM-SpaceMissionTracker folder into `~/MagicMirror/modules`. Restart MagicMirror after editing config.js.

## Update

```bash
cd ~/MagicMirror/modules/MMM-SpaceMissionTracker
git pull
```

## Configuration

Add to the modules array in `config/config.js`.

### Minimal example

```js
{ module: 'MMM-SpaceMissionTracker', position: 'top_right' },
```

### Full example

```js
{
  module: 'MMM-SpaceMissionTracker',
  position: 'top_right',
  config: {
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

| Option | Default | Description |
|---|---|---|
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
| showUpdateTime | true | Show last completed refresh time in brackets |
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

Automatic selection skips unavailable trajectories, using cached readings when possible; if all fail, mission details remain visible without distances. Manual selection retains unavailable missions. Catalogue membership does not guarantee current operational status or live ephemeris coverage. Graphics are original simplified schematics, not photographs or engineering-accurate drawings.

## Data and limitations

[JPL Horizons API](https://ssd-api.jpl.nasa.gov/doc/horizons.html) supplies ephemerides, not live telemetry. Availability depends on spacecraft trajectory coverage. Requests are sequential and cached in memory; a failed request preserves the previous reading and labels it cached. Without a previous reading, distance is unavailable. The header time is the completed refresh time, not necessarily the epoch of every reading. Signal time is a geometric approximation, not a communications schedule. Mission launch dates, agencies, destinations and selected historical milestones are maintained manually in `missions.js`; milestones are not a live news feed or necessarily the latest event. The selected spacecraft are not automatically checked for operational status. Unknown mission keys are ignored.

## Developer commands

`npm test` runs syntax checks and offline parser tests. No installation is needed. No external MagicMirror notifications are required.

## License

[MIT](LICENSE.md). Based on Dennis Rosenbaum's MMM-Template. Module author: TouaregWarrior.

## Changelog

See [CHANGELOG.md](CHANGELOG.md).
