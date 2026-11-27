[![make.fun](https://make.fun/badge/u-tuan-muda-one-word-for-your-wi-fi-a1b4fd72.svg)](https://make.fun/bounty/u-tuan-muda-one-word-for-your-wi-fi-a1b4fd72)
[![rank](https://make.fun/badge/u-tuan-muda-one-word-for-your-wi-fi-a1b4fd72/HeyRdzy/wifi-entry/rank.svg)](https://make.fun/bounty/u-tuan-muda-one-word-for-your-wi-fi-a1b4fd72)
[![reward](https://make.fun/badge/u-tuan-muda-one-word-for-your-wi-fi-a1b4fd72/HeyRdzy/wifi-entry/reward.svg)](https://make.fun/bounty/u-tuan-muda-one-word-for-your-wi-fi-a1b4fd72)

# One Word for Your Wi-Fi

Entry for [One Word for Your Wi-Fi](https://make.fun/bounty/u-tuan-muda-one-word-for-your-wi-fi-a1b4fd72) on make.fun.

One word describing my Wi-Fi:

> **gaslighting**

## Why this word — judged against the brief's five criteria, in order

1. **On-subject fit.** It describes Wi-Fi as lived, not as specced. Everyone knows the moment: the status bar says "Connected", full bars, and nothing loads.
2. **Funny at once.** The joke lands the instant you read it — your router is gaslighting you. It insists everything is fine while giving you nothing, and implies the problem is you. No explaining needed.
3. **True to how home Wi-Fi actually behaves.** The false-connected state is the single most universal home-network behaviour: the lie, not the slowness. Every home network does this; every user has stared at a "Connected" icon over a dead page.
4. **Fresh angle.** It avoids the words everyone reaches for — slow, buffering, laggy, dead, weak, spotty, flaky. Dating slang applied to Wi-Fi is the fresh lane, and gaslighting is a level deeper than the obvious first pick, ghosting: ghosting only means "it disappears", while gaslighting names the specific lie no cliché captures.
5. **Works as a single word.** One common, instantly readable word, 11 characters — no context, no hyphen, no pun that needs a footnote.

Candidates considered and rejected: ghosting (the obvious dating-slang pick, thin joke), catfishing (full bars, delivers nothing — looser mapping), breadcrumbing (names the tease, not the lie, and reads slower at 13 characters), situationship (slow to land), peekaboo (covers dropping out, not the false-connected state), needy (could describe any appliance), and the clichés slow / buffering / laggy / dead (true but score 1 on freshness and 1–2 on funny). The scoring table in `main.ts` records every candidate against all five criteria; the program picks the lexicographic winner, exactly as the judge brief instructs.

## How it works

`main.ts` scores the candidates against the five criteria, picks the winner, validates it against the gate (1–20 characters, UTF-8, non-blank, a single word), and writes it to `/output/entry.txt` (or `$MAKEFUN_OUTPUT_DIR/entry.txt` when the harness sets it), then reads the file back to verify it. The output is deterministic: the same word on every run.

```sh
node main.ts
node test.ts
```

## License

MIT — SPDX-License-Identifier: MIT. See [LICENSE](LICENSE).
