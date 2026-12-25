> Archived arrival-only trial. See the [current walkthrough](https://openfact.co.uk/connected-factory/) for timed operations.

# Can a tabletop factory run itself?

The clipboard says eight kits. The production record says the job has reached Packing. The tote contains fourteen brackets. Can you send it out?

Each kit needs two pivot brackets. The operator is short by two. Three devices can flag that discrepancy, but only if they are talking about the same job.

## Set up the line

Open the [connected factory](https://openfact.co.uk/assets/lab/factory.html) in a recent browser. The simulator runs locally. The three models share a session, so a change at the dock immediately changes the route and the checks on the scale. The physical devices need no connection for this exercise.

| Bay | Job | Kits | Brackets | Trial tote |
| --- | --- | ---: | ---: | --- |
| 1 | 14283 | 12 | 24 | Held for inspection |
| 2 | 14284 | 8 | 16 | 014 |
| 3 | 14285 | 6 | 12 | 015 |

These tote assignments belong to this exercise. The separate weighing tutorial uses different profiles. Both trial totes hold 80 g pivot brackets. Tote 014 weighs 640 g empty. Tote 015 weighs 590 g.

## Make three mistakes

First select bay 1 and press Cutting. The sheet is present and the button works. The trial refuses the arrival because the job is held. Selecting a different sheet leaves that hold in place.

Go back to bay 2. Press Cutting, then jump to Packing. The history records the attempt but the progress indicator stays at one. Press Assembly and Packing in turn. The route is now complete. Look at the scale. Fourteen brackets weigh 1,120 g. The target is 1,280 g. Add two parts, one at a time. The dashboard changes from SHORT to REVIEW.

Now add an unexplained 24 g. Simple rounding would still give sixteen. This trial checks for a residual within 5 g of a whole part. The reading fails, so the estimate disappears. Clear the extra mass and select tote 015. Ten brackets at 80 g each give a plausible 800 g. It is a perfectly good reading for the wrong job. Return to tote 014.

## What did the factory actually record?

Download both exports before you close the tab. The arrivals CSV contains three rows after the header, all for JOB-14284. The event log contains 15 records, including two refused button presses. It also includes the opening clipboard and scale observations. The files answer different questions. Which arrivals can I report? What happened during the trial?

Extract the Integrations ZIP on a Raspberry Pi or desktop with Python 3.9 or newer. From the extracted folder, run

```sh
python3 replay.py
python3 arrivals.py examples/connected.csv
python3 -m unittest
```

This replay reads logs from the archived trial only. For a log from the current demo, run `python3 worklog.py factory.jsonl`. The independent Python reader checks the station sequence and recalculates the count from the mass. Try selecting bay 3 with tote 015 and repeating the route. The two jobs retain their own progress.

## Why stop at review?

A pair of 80 g brackets and a single 160 g object can weigh the same. The tag identifies a board. A button records a report. The scale measures mass. None of them has seen the fitted parts. Ask a person to inspect the kit before it leaves. The demonstrator issues no production orders and sends no commands to machinery.
