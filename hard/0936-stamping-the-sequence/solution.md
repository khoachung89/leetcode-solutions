# 936. Stamping The Sequence

**Difficulty:** Hard · **Tags:** String, Stack, Greedy, Queue · [Problem on LeetCode](https://leetcode.com/problems/stamping-the-sequence/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Start from a row of `len(target)` blank cells. One move places the whole `stamp` at some position (it must fit inside the row), overwriting those cells. Find a list of positions, at most `10 * len(target)` of them, whose moves in order produce `target`, or return an empty list if that is impossible. Any valid list is accepted.

## Idea

Thinking forwards is hard because later stamps overwrite earlier ones. Think **backwards** instead. The last stamp leaves its window exactly equal to `stamp`. Undo it: those cells could have held anything before, so turn them into wildcards. Now some other window may match `stamp` everywhere except at wildcard cells, so it can be the stamp before the last one. Undo it too, and continue until every cell is a wildcard. Reversing the undo order gives the answer.

Undoing a window never hurts: wildcards only make other windows easier to match. So the greedy "undo anything that matches" either erases every cell or gets stuck, and getting stuck means no solution exists. Each window is undone at most once, so there are at most `n - m + 1` moves, well inside the limit.

To avoid rescanning all windows after each undo, keep for each window `todo[i]`, the number of its cells that differ from `stamp` and are not erased yet. When a cell `p` gets erased, only the (at most `m`) windows covering `p` change: those that had a mismatch at `p` lose one. A window whose count hits zero is undone, and its newly erased cells go into a queue.

## Steps

1. For every window `i`, count `todo[i]`, the mismatches between `target[i..i+m)` and `stamp`.
2. Undo every window with `todo[i] == 0`: record `i`, mark its cells erased, push newly erased cells on a queue.
3. Pop a cell `p`; for each window `i` covering it with `target[p] != stamp[p - i]`, decrement `todo[i]`; at zero, undo window `i` as in step 2.
4. When the queue is empty, return the recorded windows reversed if every cell is erased, else `[]`.

## Complexity

- **Time:** O(n · m): the initial counts, and each erased cell touches at most `m` windows.
- **Space:** O(n) for the counts, flags and queue.
