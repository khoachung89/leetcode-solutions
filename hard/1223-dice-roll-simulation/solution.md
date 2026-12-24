# 1223. Dice Roll Simulation

**Difficulty:** Hard · **Tags:** Array, Dynamic Programming · [Problem on LeetCode](https://leetcode.com/problems/dice-roll-simulation/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Count the sequences of `n` die rolls in which face `i` never appears more than `rollMax[i]` times in a row. Return the count modulo 10^9 + 7.

## Idea

Whether the next roll is allowed depends only on the last face and how long its current streak is. So the state after each roll is `(face f, streak length k)`, with `1 <= k <= rollMax[f]`. From one length to the next:

- rolling a **different** face starts a streak of length 1 for it: every sequence not ending in `f` can do this, so `new[f][1] = total - (sequences ending in f)`;
- rolling the **same** face extends the streak: `new[f][k] = old[f][k - 1]` for `k >= 2`, and a streak already at `rollMax[f]` simply has no continuation with `f`.

Only the previous length is needed, so two layers of at most 6 × 15 numbers suffice.

## Steps

1. For length 1, set `run[f][1] = 1` for every face.
2. Repeat `n - 1` times: compute `endings[f] = sum of run[f]` and `total = sum of endings`; build the next layer with the two rules above, reducing modulo 10^9 + 7 (add the modulus before taking the remainder of a difference).
3. Return the sum of all entries of the last layer.

## Complexity

- **Time:** O(n · 6 · R), where R = max(rollMax) ≤ 15.
- **Space:** O(6 · R) for two layers.
