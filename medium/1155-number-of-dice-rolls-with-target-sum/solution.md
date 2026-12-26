# 1155. Number of Dice Rolls With Target Sum

**Difficulty:** Medium · **Tags:** Dynamic Programming · [Problem on LeetCode](https://leetcode.com/problems/number-of-dice-rolls-with-target-sum/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Count the ordered outcomes of rolling `n` dice with faces `1..k` whose faces add up to `target`, modulo `10^9 + 7`.

## Idea

Roll the dice one at a time. Let `ways[s]` be the number of ways the dice rolled so far add up to `s`. Before any die, only the sum 0 is reachable, once. Adding one die that shows `f` moves sum `s - f` to `s`, so

`next[s] = ways[s-1] + ways[s-2] + ... + ways[s-k]` (terms with negative index are 0).

That is a sum over a window of `k` consecutive entries, so instead of looping over the `k` faces, keep a running window sum: add `ways[s-1]` as `s` grows and drop `ways[s-k-1]` once it leaves the window. Sums above `target` never matter, so the table has `target + 1` entries.

## Steps

1. `ways = [1, 0, ..., 0]` of size `target + 1`.
2. Repeat `n` times: build `next` with a sliding window: for `s = 1..target`, add `ways[s-1]`, subtract `ways[s-k-1]` if that index exists, reduce modulo `10^9 + 7`, and store the window in `next[s]`.
3. Replace `ways` with `next`.
4. Return `ways[target]`.

## Complexity

- **Time:** O(n * target).
- **Space:** O(target), two rows of the table.
