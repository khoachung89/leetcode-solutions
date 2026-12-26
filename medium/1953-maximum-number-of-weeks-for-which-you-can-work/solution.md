# 1953. Maximum Number of Weeks for Which You Can Work

**Difficulty:** Medium · **Tags:** Array, Greedy · [Problem on LeetCode](https://leetcode.com/problems/maximum-number-of-weeks-for-which-you-can-work/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Each project has some number of one-week milestones. You finish one milestone per week and may never work on the same project two weeks in a row. Return the most weeks you can keep working.

## Idea

Only the largest project can cause trouble. Let `biggest` be its milestone count and `rest` the sum of all others.

- If `biggest <= rest + 1`, every milestone can be scheduled: place the largest project's milestones in every other slot and fill the gaps (and the tail) with the other projects, which can always be arranged so no project repeats back to back. Answer: `total`.
- Otherwise the largest project needs a different project between each pair of its own weeks. With `rest` separators we can do at most `rest + 1` of its milestones, so the answer is `rest + (rest + 1) = 2 * rest + 1`.

## Steps

1. Compute `total` and `biggest`; set `rest = total - biggest`.
2. Return `total` if `biggest <= rest + 1`, else `2 * rest + 1`.

The total can reach about `10^14`, so use 64-bit integers.

## Complexity

- **Time:** O(n).
- **Space:** O(1).
