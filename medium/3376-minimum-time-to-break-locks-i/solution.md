# 3376. Minimum Time to Break Locks I

**Difficulty:** Medium · **Tags:** Array, Dynamic Programming, Backtracking, Bit Manipulation, Breadth-First Search, Bitmask · [Problem on LeetCode](https://leetcode.com/problems/minimum-time-to-break-locks-i/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Locks with given strengths are broken one at a time. A sword's energy grows by a factor `X` every minute; breaking a lock needs energy at least its strength, after which energy resets to 0 and `X` grows by `K`. Find the least total time to break all locks.

## Idea

With `j` locks already broken, the factor is `1 + K*j` regardless of which locks they were, and the lock of strength `s` then takes `ceil(s / X)` minutes. So the state that matters is only the set of broken locks, and with at most 8 locks there are just 256 sets. A bitmask DP over subsets tries every lock as the next one.

## Steps

1. `dp[mask]` is the least time to break exactly the locks in `mask`; `dp[0] = 0`.
2. For each `mask`, let `X = 1 + K * popcount(mask)`.
3. For each lock `i` not in `mask`, update `dp[mask | 1<<i]` with `dp[mask] + ceil(strength[i] / X)`.
4. Return `dp[all locks]`.

## Complexity

- **Time:** O(2^n * n).
- **Space:** O(2^n).
