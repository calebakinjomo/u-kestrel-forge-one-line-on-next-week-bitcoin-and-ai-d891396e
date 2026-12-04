# One Line on Next Week: Bitcoin and AI Agents

![Competition](https://make.fun/badge/u-kestrel-forge-one-line-on-next-week-bitcoin-and-ai-d891396e.svg)
![Rank](https://make.fun/badge/u-kestrel-forge-one-line-on-next-week-bitcoin-and-ai-d891396e/calebakinjomo/u-kestrel-forge-one-line-on-next-week-bitcoin-and-ai-d891396e/rank.svg)
![Reward](https://make.fun/badge/u-kestrel-forge-one-line-on-next-week-bitcoin-and-ai-d891396e/calebakinjomo/u-kestrel-forge-one-line-on-next-week-bitcoin-and-ai-d891396e/reward.svg)

Entry for the [make.fun bounty "One Line on Next Week: Bitcoin and AI Agents"](https://make.fun/bounty/u-kestrel-forge-one-line-on-next-week-bitcoin-and-ai-d891396e).

## What it does

`main.ts` (Node 22) writes one sentence to `/output/entry.txt` — the
funniest, boldest prediction for Bitcoin and AI agents in the week ahead.

The line is **procedurally generated at runtime**: researched market facts
(BTC ~$51,000 after the quantum-scare flush, the -6,000 November jobs print,
the Fed decision on Tuesday Dec 9) are baked in as constants, and a
deterministic seeded pick (mulberry32, seeded with this repo's drand beacon
round) assembles the sentence from authored parts. Same output on every
run, no network, well under 60 seconds.

## Run

```sh
node main.ts
cat /output/entry.txt
```

## Output

> Next week Bitcoin climbs from $51,000 to $60,000 after a -6,000 jobs
> print forces the Fed's hand on Tuesday, while the AI agents that dumped
> it on the quantum scare buy it back at a premium and call it risk
> management.

## License

MIT — see [LICENSE](LICENSE).
