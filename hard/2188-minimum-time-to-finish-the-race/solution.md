# 2188. Minimum Time to Finish the Race

**Difficulty:** Hard · **Tags:** Array, Dynamic Programming · [Problem on LeetCode](https://leetcode.com/problems/minimum-time-to-finish-the-race/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

A tire `[f, r]` takes `f` seconds for its first lap and each further lap takes `r` times longer than the one before. You may switch to a fresh tire of any type (supply is unlimited) for a fixed `changeTime`. Find the minimum total time for a given number of laps.

## Idea

Split the race into **stints**: runs of consecutive laps on one fresh tire.

1. **Stints are short.** Since `r >= 2`, lap `k` of a tire costs `f * r^(k-1)`. As soon as that reaches `changeTime + f`, switching to a fresh copy of the same tire is at least as good, so no stint is ever longer than about 18 laps (`2^17 > 10^5`). For every length `k` up to that cap, `best[k]` = the cheapest `k`-lap stint over all tire types.
2. **Combine stints.** `dp[i]` = minimum time for `i` laps = `min over k of dp[i - k] + changeTime + best[k]`. Every stint pays `changeTime` before it, so start from `dp[0] = -changeTime` to cancel the charge for the first tire.

## Steps

1. For each tire, accumulate the stint totals `f, f + f*r, ...` into `best[k]`, stopping once the next lap would cost at least `changeTime + f`.
2. `dp[0] = -changeTime`; for `i = 1..numLaps`, try every `k <= i` with a finite `best[k]`.
3. Return `dp[numLaps]`.

## Complexity

- **Time:** O(T · L + numLaps · L), where T is the number of tires and L (about 18) is the longest useful stint.
- **Space:** O(numLaps).
