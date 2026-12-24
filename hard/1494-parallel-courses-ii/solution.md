# 1494. Parallel Courses II

**Difficulty:** Hard · **Tags:** Dynamic Programming, Bit Manipulation, Graph Theory, Bitmask · [Problem on LeetCode](https://leetcode.com/problems/parallel-courses-ii/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

There are `n <= 15` courses with prerequisite pairs forming a DAG, and at most `k` courses fit in one semester. A course can be taken once all of its prerequisites were finished in earlier semesters. Return the fewest semesters needed to finish everything.

## Idea

Greedy choices (by depth, by number of dependants) look tempting but have counterexamples, because which `k` courses you take now changes what opens up later. With `n <= 15`, the state "which courses are finished" fits in a 15-bit mask, so we can afford a DP over all `2^n` sets.

From a finished set `mask`, the courses we may take next are those not in `mask` whose prerequisite mask is contained in `mask`. If there are at most `k` of them, taking all of them is never worse. Otherwise we must pick exactly `k` (taking fewer than `k` when more are ready never helps), so we enumerate the submasks of the ready set with exactly `k` bits.

Every transition adds courses, so processing masks in increasing numeric order handles each state after all its predecessors.

## Steps

1. Build `prereq[i]`, the bitmask of courses required before course `i`.
2. `dp[0] = 0`, every other `dp[mask] = infinity`.
3. For each reachable `mask` in increasing order, compute the ready set `avail`.
4. If `popcount(avail) <= k`, relax `dp[mask | avail]`; else, for every submask `sub` of `avail` with `popcount(sub) == k`, relax `dp[mask | sub]` with `dp[mask] + 1`.
5. Return `dp[(1 << n) - 1]`.

## Complexity

- **Time:** O(3^n) in the worst case: summed over all masks, enumerating submasks of the complement is `3^n`; plus O(n · 2^n) to build the ready sets. For `n = 15` that is about 14 million steps.
- **Space:** O(2^n) for the DP table.
