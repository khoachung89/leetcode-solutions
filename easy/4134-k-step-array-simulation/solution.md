# 4134. K-Step Array Simulation

**Difficulty:** Easy · **Tags:** Array, Simulation · [Problem on LeetCode](https://leetcode.com/problems/k-step-array-simulation/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked
Apply a local rule `k` times: in each step an element gains 1 if it is strictly greater than its left neighbour and loses 1 if it is at most its right neighbour, all decided from the array as it was at the start of the step. Return the array after `k` steps.

## Idea
The limits are tiny (`n, k <= 100`), so a direct simulation is enough. The only trap is the word "simultaneously": every comparison in a step must read the old values. Build the next array as a copy and change only the copy, reading from the current array.

## Steps
1. `cur` = copy of `nums`.
2. Repeat `k` times: `nxt` = copy of `cur`; for each `i`, add 1 if `i > 0` and `cur[i] > cur[i-1]`, subtract 1 if `i < n-1` and `cur[i] <= cur[i+1]`; then `cur = nxt`.
3. Return `cur`.

## Complexity
- **Time:** O(n * k).
- **Space:** O(n).
