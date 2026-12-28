# OpenFACT

Build workshop tools with off-the-shelf electronics and printable parts. An initiative by [SmartFACT](https://smartfact.ai/).

Start with the [documentation](https://openfact.co.uk/), or choose an experiment below. You can try the browser and desktop examples without a SmartFACT account.

| Project | First experiment | What you need |
| --- | --- | --- |
| [OpenFACT Core](https://openfact.co.uk/core/) | Run diagnostics and compare two rear mounts | Pico 2 W, 2.9 inch Waveshare and Chain RGB |
| [Order Check](https://openfact.co.uk/order-check/) | Scan a job, apply a hold and scan again | Browser or Core with the PC bridge |
| [Tabletop factory](https://github.com/smart-fact/openfact-tabletop-factory) | Identify a job and record timed operations | Browser, then optional Pico 2 or NanoC6 |
| [Clipboard dock](https://github.com/smart-fact/openfact-clipboard-dock) | Move a held job between bays | Desktop preview, or M5Paper and RFID2 |
| [Box station](https://github.com/smart-fact/openfact-box-station) | Estimate a count from net weight | Python and synthetic weights |

## How the projects fit together

The [workstation](https://openfact.co.uk/workstation/) records operator-confirmed work, pauses and problems. The dock reports the latest observation in each bay. A weight reading estimates a quantity. Only the first is a record of a process step. Never infer completion from a missing tag or a lighter box.

[Core](https://github.com/smart-fact/openfact-core) provides a shared terminal, printable fit samples, CircuitPython build and experimental dock messages. [Integrations](https://github.com/smart-fact/openfact-integrations) shows how to use a tabletop export locally. The examples run independently.

## Share a build

Include the project revision, board model, wiring, power supply, software versions, steps, expected result and what you observed. For a rack, include reader spacing and missed or incorrect reads. For a scale, include reference masses and repeated readings. Remove customer records, network credentials and real tag identifiers.

These are bench experiments. Use synthetic jobs and isolated test equipment. Physical builds and production integrations still need validation.

## Licence

Under the Apache License 2.0. [LICENSING.md](LICENSING.md) says which covers what, and whose the other parts are. This is experimental work and comes without a warranty. [OpenFACT project guide](https://openfact.co.uk/)

## Tabletop factory

[Try the connected simulation](https://openfact.co.uk/connected-factory/). Choose 14284 and run Cutting, Assembly and Packing, identifying the job at each bench. Tote 014 starts two brackets short. Check the kit before release.

Both new demos build from Workstation/app in openfact-tabletop-factory. See [source downloads](https://openfact.co.uk/developers/) for the application, device models and integration scripts. Use worklog.py for new Events downloads.

## Archived arrival-only simulation

[Read the walkthrough](line/feature.md)

The connected trial uses separate example tote assignments to match the dock's printed job sheets. The HTML includes the CAD views and shared state. It works offline, requires no account and does not connect to physical devices. Export before reloading.

To rebuild, extract the tabletop, dock and box source ZIPs beside this repository, retaining their openfact- names. Alternatively set OPENFACT_REPOS to their parent directory. Use Node.js 20+, npm and Python 3.9+. From this repository root run

```sh
npm install --prefix line --no-save three@0.180.0 esbuild@0.25.10
python3 line/build.py
```

Open `line/dist/index.html`. Use a browser with WebGL 2 and gzip DecompressionStream support for the 3D models. The form controls also work without 3D. The bundled line.cjs mirrors OpenFACT Core. The Raspberry Pi model notice is in line/Pico-LICENSE.txt and the build includes the Three.js licence. The sample session and Python checks are in the Integrations download.
