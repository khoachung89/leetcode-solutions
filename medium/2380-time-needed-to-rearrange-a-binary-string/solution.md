# 2380. Time Needed to Rearrange a Binary String

**Difficulty:** Medium · **Tags:** String, Dynamic Programming, Simulation · [Problem on LeetCode](https://leetcode.com/problems/time-needed-to-rearrange-a-binary-string/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Every second, all `"01"` pairs in a binary string turn into `"10"` at the same time. Report how many seconds pass until no `"01"` is left.

## Idea

The process stops when all ones sit on the left. Each `1` must jump over every `0` before it, so it needs at least `zeros` seconds. It may also be held up: a `1` cannot move into a spot the `1` ahead of it has not left yet, so it finishes at least one second after that one. Scanning left to right, the finishing time of the latest `1` (that has some zero before it) is `max(previous + 1, zeros)`, and the last such value is the answer. Ones with no zero before them never move and are skipped. This gives O(n) instead of the O(n^2) simulation.

## Steps

1. Keep `zeros = 0` and `time = 0`.
2. For each character: a `0` increments `zeros`; a `1` with `zeros > 0` sets `time = max(time + 1, zeros)`.
3. Return `time`.

## Complexity

- **Time:** O(n).
- **Space:** O(1).
