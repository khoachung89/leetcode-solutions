# 1986. Minimum Number of Work Sessions to Finish the Tasks

**Difficulty:** Medium · **Tags:** Array, Dynamic Programming, Backtracking, Bit Manipulation, Bitmask · [Problem on LeetCode](https://leetcode.com/problems/minimum-number-of-work-sessions-to-finish-the-tasks/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Each task takes a whole number of hours and must be done inside one work session; a session lasts at most `sessionTime` hours, and every task fits in one session. Return the fewest sessions needed to finish all tasks (at most 14 of them).

## Idea

This is bin packing, which is hard in general, but 14 tasks allow a DP over subsets. Imagine doing the tasks one after another and filling sessions greedily: a task goes into the current session if it fits, otherwise it opens a new one. Every packing can be produced this way by some order, so it is enough to optimise over orders.

For a subset `mask`, store the best pair `(sessions, used)`: the number of sessions opened and the time already used in the last one, compared lexicographically. Fewer sessions is always better; with equal sessions, less time used in the open session leaves more room and is never worse. Adding task `t` to the state gives `(sessions, used + t)` if it fits, else `(sessions + 1, t)`.

## Steps

1. `best[0] = (1, 0)` (one empty session open); all other masks start as "infinite".
2. For masks in increasing order and each task `i` not in `mask`, compute the new pair and keep the smaller one in `best[mask | 1 << i]`.
3. Return `best[full].sessions`.

## Complexity

- **Time:** O(2^n * n), about 230,000 transitions for `n = 14`.
- **Space:** O(2^n).
