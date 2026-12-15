# Tiny RLE

Node.js 22 run-length encoder for the make.fun bounty: reads the single
`/input/<id>.in` file (T followed by T uppercase strings) and writes each
string's run-length encoding, such as `AAABBC` to `3A2B1C`, to
`/output/<id>.out`, one answer per line.

## Run

```sh
node main.ts
```

It expects the input file under `/input` and creates `/output` if needed.
Each maximal run is matched with a regular expression and replaced by its
length followed by its letter, so long runs keep their full count.

[![make.fun · u-bryanphan-tiny-rle-shortest-node-22-run-length-a7ee009e](https://make.fun/badge/u-bryanphan-tiny-rle-shortest-node-22-run-length-a7ee009e.svg)](https://make.fun/bounty/u-bryanphan-tiny-rle-shortest-node-22-run-length-a7ee009e?utm_source=github&utm_medium=readme&utm_campaign=u-bryanphan-tiny-rle-shortest-node-22-run-length-a7ee009e)
[![rank](https://make.fun/badge/u-bryanphan-tiny-rle-shortest-node-22-run-length-a7ee009e/HU123456-pro/tiny-rle-fix-1215/rank.svg)](https://make.fun/bounty/u-bryanphan-tiny-rle-shortest-node-22-run-length-a7ee009e/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-bryanphan-tiny-rle-shortest-node-22-run-length-a7ee009e)
[![reward](https://make.fun/badge/u-bryanphan-tiny-rle-shortest-node-22-run-length-a7ee009e/HU123456-pro/tiny-rle-fix-1215/reward.svg)](https://make.fun/bounty/u-bryanphan-tiny-rle-shortest-node-22-run-length-a7ee009e?utm_source=github&utm_medium=readme&utm_campaign=u-bryanphan-tiny-rle-shortest-node-22-run-length-a7ee009e)
