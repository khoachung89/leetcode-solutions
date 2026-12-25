# 3324. Find the Sequence of Strings Appeared on the Screen

**Difficulty:** Medium · **Tags:** String, Simulation · [Problem on LeetCode](https://leetcode.com/problems/find-the-sequence-of-strings-appeared-on-the-screen/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

A keyboard has two keys: one appends the letter `a`, the other advances the last letter to the next one in the alphabet. List every string shown on the screen while typing a target with the fewest key presses.

## Idea

The second key can only change the last letter, so letters must be finished left to right. Each target letter costs exactly one append (giving `a`) plus enough advances to reach it; any other order wastes presses. The answer is just that simulation written down.

## Steps

1. Keep the finished prefix `cur`.
2. For each target letter `ch`, emit `cur + 'a'`, `cur + 'b'`, ..., `cur + ch`.
3. Append `ch` to `cur` and continue.

## Complexity

- **Time:** O(26 * n^2) characters written, which is also the size of the output.
- **Space:** O(1) apart from the output.
