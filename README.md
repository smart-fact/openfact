# OpenFACT

Build workshop tools with off-the-shelf electronics and printable parts. An initiative by [SmartFACT](https://smartfact.ai/).

Start with the [documentation](https://openfact.co.uk/), or choose an experiment below. You can try the browser and desktop examples without a SmartFACT account.

| Project | First experiment | What you need |
| --- | --- | --- |
| [Tabletop factory](https://github.com/smart-fact/openfact-tabletop-factory) | Move a job through Cutting, Assembly and Packing | Browser, then optional Pico 2 or NanoC6 |
| [Clipboard dock](https://github.com/smart-fact/openfact-clipboard-dock) | Move a held job between bays | Desktop preview, or M5Paper and RFID2 |
| [Box station](https://github.com/smart-fact/openfact-box-station) | Estimate a count from net weight | Python and synthetic weights |

## How the projects fit together

The tabletop factory records arrivals. The dock reports the latest observation in each bay. A weight reading estimates a quantity. Only the first is a record of a process step. Never infer completion from a missing tag or a lighter box.

[Core](https://github.com/smart-fact/openfact-core) documents the experimental dock messages. [Integrations](https://github.com/smart-fact/openfact-integrations) shows how to use a tabletop export locally. The examples run independently.

## Share a build

Include the project revision, board model, wiring, power supply, software versions, steps, expected result and what you observed. For a rack, include reader spacing and missed or incorrect reads. For a scale, include reference masses and repeated readings. Remove customer records, network credentials and real tag identifiers.

These are bench experiments. Use synthetic jobs and isolated test equipment. Physical builds and production integrations still need validation.

## Release status

Local development material. No open licence has been assigned yet. [OpenFACT project guide](https://openfact.co.uk/)
