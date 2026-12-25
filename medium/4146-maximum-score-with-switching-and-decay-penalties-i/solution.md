# 4146. Maximum Score With Switching and Decay Penalties I

**Difficulty:** Medium · **Tags:** Array, Dynamic Programming · [Problem on LeetCode](https://leetcode.com/problems/maximum-score-with-switching-and-decay-penalties-i/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

At each of `n` steps we sit in one of three states and collect that state's points for the step. Moving to a different state costs a fixed transition price; staying costs `decay[state]` times the length of the current run so far. Maximise points minus penalties.

## Idea

The penalty for staying depends on how long we have already stayed, so the DP state must remember the run length: `dp[s][k]` = best score after the current step, sitting in state `s` with a run of length `k`.

- Staying: `dp'[s][k + 1] = dp[s][k] + events[i][s] - decay[s] · k`.
- Switching into `s`: `dp'[s][1] = events[i][s] + max over prev != s of (best[prev] - transitionCost[prev][s])`, where `best[prev]` is the maximum of `dp[prev][·]` over all run lengths.

With `n <= 1000` the run length is at most `n`, so there are about `3 · n² / 2` updates. Values reach about `10^12` (transition costs up to `10^9` each), so we use 64-bit integers.

## Steps

1. Initialise `dp[s][1] = events[0][s]`.
2. For each later step, compute `best[s]`, then the switch value for each state and all stay values.
3. Return the maximum over all states and run lengths.

## Complexity

- **Time:** O(n²).
- **Space:** O(n) with two rolling rows per state.
