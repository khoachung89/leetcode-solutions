# 3993. Maximum Value of an Alternating Sequence

**Difficulty:** Medium · **Tags:** Math, Greedy · [Problem on LeetCode](https://leetcode.com/problems/maximum-value-of-an-alternating-sequence/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked
A sequence of `n` integers starts at `s`, strictly alternates between going up and going down, and each step changes the value by at most `m`. Return the largest value that can appear in such a sequence.

## Idea
To climb as high as possible, every upward step should be `+m` and every downward step should lose as little as possible, which is `-1` (it must be strict). Starting with an upward step gives at least as many upward steps as starting downwards.

With `n - 1` steps starting upwards, there are `u = ceil((n - 1) / 2) = floor(n / 2)` upward steps, and the peak is right after the last of them, after `u - 1` downward steps: `s + u * m - (u - 1)`. A single-element sequence just returns `s`.

The result can reach about 5 * 10^13, so it is a 64-bit value.

## Steps
1. If `n == 1`, return `s`.
2. `u = n / 2` (integer division).
3. Return `s + u * m - (u - 1)`.

## Complexity
- **Time:** O(1).
- **Space:** O(1).
