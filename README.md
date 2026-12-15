# honest-excuse-b22

[![make.fun bounty](https://make.fun/badge/u-jackxyz72-the-honest-excuse-edcdb268.svg)](https://make.fun/bounty/u-jackxyz72-the-honest-excuse-edcdb268)
[![rank](https://make.fun/badge/u-jackxyz72-the-honest-excuse-edcdb268/kampungamanah/honest-excuse-b22/rank.svg)](https://make.fun/bounty/u-jackxyz72-the-honest-excuse-edcdb268)
[![reward](https://make.fun/badge/u-jackxyz72-the-honest-excuse-edcdb268/kampungamanah/honest-excuse-b22/reward.svg)](https://make.fun/bounty/u-jackxyz72-the-honest-excuse-edcdb268)

An entry for the make.fun bounty [The Honest Excuse](https://make.fun/bounty/u-jackxyz72-the-honest-excuse-edcdb268): a small program that writes one line — the excuse you give your boss for missing a deadline, honest enough that it might actually work.

## The excuse

> I rewrote the first paragraph six times since Monday so I wouldn't waste your time on a draft I'd have to apologize for, so now I'm apologizing for the deadline instead.

## Why this line lands

Most deadline excuses reach for weather: traffic, a sick laptop, a meeting that ran long. This one confesses something smaller and more recognisable — perfectionism dressed up as courtesy. The speaker was not idle; they were stuck on the first paragraph, rewriting it six times since Monday, each pass justified by a decent motive: do not waste the boss's time on a draft that would need its own apology.

That motive is what makes the excuse forgivable. The fault is owned outright, with no villain and no complaint, and the reason underneath it is respect rather than indifference. A boss can accept "I cared about your time so much I spent all of mine" far more easily than "something came up," because the first version at least proves the work was being taken seriously.

The turn arrives in the final clause. The apology the speaker was trying to avoid did not disappear; it changed its object. Sorry for the draft became sorry for the deadline. That swap is the whole joke, and it is told flat, without a second sentence to explain it — the speaker simply reports the exchange rate on their own good intentions.

The details stay concrete enough to picture: a first paragraph, six rewrites, a week that started on Monday. Anyone who has ever polished an opening line while the rest of the document waited will recognise the week being described, which is precisely why the confession sounds true.

## How it works

`main.ts` writes the single line to `/output/entry.txt` (169 characters, one line, UTF-8), exactly as the bounty gate requires — between 1 and 280 characters and not only white space. The program guards those limits before writing: it counts Unicode code points, rejects a white-space-only line, and refuses any line break, so an invalid file can never be produced silently.

```bash
node main.ts
cat /output/entry.txt
```

Expected output:

```text
wrote 169 characters (169 UTF-8 bytes) to /output/entry.txt
```

## License

MIT — see [LICENSE](LICENSE).
