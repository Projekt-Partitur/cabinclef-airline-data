# CabinClef airline policies for musical instruments

Can a violin, viola, guitar, cello or small wind or brass instrument travel in the aircraft cabin?
This dataset gives the answer for 109 airlines, with a link to each airline's own policy page and
the date we last checked it.

It is the data behind [CabinClef](https://cabinclef.com), a free guide for musicians who fly with
their instruments. We publish it so that musicians, orchestras, unions, researchers and other
tools can use it and build on it.

Published by Projekt Partitur Inc. (CabinClef). **Not legal advice. Not affiliated with any airline.**

## Files

| File | What it is |
| --- | --- |
| `airlines.json` | The full dataset: one entry per airline. |
| `verdicts.csv` | The same answers as a table: one row per airline and instrument. |
| `LICENSE` | Creative Commons Attribution 4.0 International. |

## What is in `airlines.json`

At the top: `name`, `publisher`, `homepage`, `license`, `licenseUrl`, `attribution`,
`schemaVersion` (currently 2), `lastChecked` (the most recent check of any airline), and three lists:

- `regions`: `na` Americas, `eu` Europe and Africa, `as` Asia, Pacific and Gulf.
- `instruments`: `violin`, `viola`, `guitar`, `cello`, `wind` (small wind or brass).
- `verdictKinds`: the six possible answers (see below).

Then `airlines`, sorted by `id`. Each airline has:

| Field | Meaning |
| --- | --- |
| `id` | A stable identifier, lower-case with hyphens, for example `air-canada`. |
| `name` | The airline's name. |
| `code` | Its IATA code (two codes joined by a slash where an entry covers two sister carriers, for example `JQ/GK`). |
| `region` | One of the region ids above. |
| `lowCost` | `true` for low-cost carriers. |
| `sellsInstrumentSeat` | `Yes`, `No` or `Ask`: whether the airline sells an extra seat for an instrument. |
| `source` | `label` and `url` of the airline's own page that the entry is based on. |
| `checked` | The date (YYYY-MM-DD) we last compared the entry with the airline's page. |
| `changed` | The date the rules or answers last really changed. Never later than `checked`. |
| `rules` | The airline's instrument rules, summarised in our own words. |
| `verdicts` | For each instrument, a `kind` (the answer) and a `text` (the answer explained in a sentence or two). |

The answer kinds:

| `kind` | Meaning |
| --- | --- |
| `ok` | Cabin: yes |
| `space` | Cabin, if there is space |
| `size` | Cabin, if the case measures within the airline's limit |
| `seat` | Buy the instrument its own seat |
| `check` | Not accepted in the cabin |
| `ask` | The policy is unclear: ask the airline before you book |

`verdicts.csv` has the columns `airline_id`, `airline`, `code`, `region`, `instrument`, `verdict`,
`verdict_label`, `text`, `sells_instrument_seat`, `source_url`, `checked`, `changed`.

## Where the data comes from

Every entry is written by CabinClef from the airline's own published policy, linked in `source`.
The summaries and answers are our reading of that policy, in our own words. We do not copy the
airlines' text; follow the link to read it in full. Where a policy is silent or unclear, the answer
says so (`ask`) instead of guessing.

## How it is checked and updated

- An automated check reads several airline policy pages every day and flags any difference from
  this data. A person reviews each difference before anything is changed.
- Every airline is re-read in full at least once a quarter.
- `checked` moves forward each time an entry is confirmed. `changed` moves only when the rules or
  answers really change, so you can tell a re-confirmation from a new rule.
- The history of this repository shows every change.

Airline rules change without notice, and staff at the airport have the final say. Always confirm
with the airline before you travel.

## Licence and how to attribute

The dataset is licensed under [Creative Commons Attribution 4.0 International](https://creativecommons.org/licenses/by/4.0/)
(CC BY 4.0). You may copy, share and adapt it, for any purpose, including commercially, as long as
you give credit. A credit like this is enough:

> Airline instrument policies from CabinClef (https://cabinclef.com), CC BY 4.0.

If you changed the data, please say so. The licence covers CabinClef's summaries, answers and the
compilation. The airlines' own policy pages remain theirs, and the names of airlines are used only
to identify them. The CabinClef name and logo are not part of the licence.

## Report an error

If an entry is wrong or out of date, please tell us and include a link to the airline page that
shows the current rule:

- open an issue in this repository, or
- write to hello@cabinclef.com.

We check every report against the airline's own page before changing the data.

## Disclaimer

This is general information, not legal advice, and it is provided as it is, without warranty.
CabinClef and Projekt Partitur Inc. are not affiliated with, endorsed by or sponsored by any
airline. An answer here does not guarantee that an airline will accept your instrument.
