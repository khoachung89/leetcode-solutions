# 1575. Count All Possible Routes

**Difficulty:** Hard · **Tags:** Array, Dynamic Programming, Memoization · [Problem on LeetCode](https://leetcode.com/problems/count-all-possible-routes/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Cities sit at distinct positions on a line; moving between two of them burns fuel equal to their distance. Count the routes from a start city to a finish city that never run out of fuel, where cities (start and finish included) may be visited any number of times, modulo 1e9 + 7.

## Idea

A route is determined by where we are and how much fuel is left; the path that led there does not matter. Let `dp[f][i]` be the number of routes that begin at city `i` with `f` fuel and end at `finish`. Being at `finish` already counts as one route (we may stop), and from `i` we can fly to any other city `j` whose distance `d` fits in `f`:

`dp[f][i] = [i == finish] + Σ dp[f - d][j]` over `j != i` with `d = |loc[i] - loc[j]| <= f`.

Every move costs at least 1 (positions are distinct), so `dp[f]` depends only on smaller fuel levels, and filling `f = 0, 1, ..., fuel` in order works.

## Steps

1. Create `dp` with `fuel + 1` rows and `n` columns.
2. For `f` from 0 to `fuel`, for each city `i`: start from 1 if `i` is `finish`, add `dp[f - d][j]` for each reachable `j != i`, take it mod p.
3. Return `dp[fuel][start]`.

## Complexity

- **Time:** O(n² · fuel).
- **Space:** O(n · fuel).
