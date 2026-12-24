# 2790. Maximum Number of Groups With Increasing Length

**Difficulty:** Hard · **Tags:** Array, Math, Binary Search, Greedy, Sorting · [Problem on LeetCode](https://leetcode.com/problems/maximum-number-of-groups-with-increasing-length/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Number `i` may be used in at most `usageLimits[i]` groups. Each group holds distinct numbers, and every group must be strictly larger than the one before it. Find the largest possible number of groups.

## Idea

With `k` groups we may as well use sizes exactly `1, 2, ..., k`, the smallest strictly increasing sizes, which need `k(k+1)/2` slots in total. Think of the groups as columns of heights `1..k` and of each number as a supply of at most `usageLimits[i]` cells, never two in the same column.

Scan the limits from smallest to largest with a running sum `total`, and open group `k+1` as soon as `total` reaches the triangular number `(k+1)(k+2)/2`. Two observations explain why this greedy works:

- Opening a group needs one more cell than the previous group, and the scan opens at most one group per number, so `k` never exceeds the count of numbers seen, and no column ever needs two cells from the same number.
- Surplus carries over. A large limit that arrives after small ones can spend its spare usage in the taller columns, which the small numbers alone could not fill, so once the limits are sorted only the running total matters, not each limit on its own.

The check was cross-validated against a max-flow brute force on random small inputs.

## Steps

1. Sort `usageLimits` in increasing order.
2. `total = 0`, `k = 0`.
3. For each `u`: `total += u`; if `total >= (k+1)(k+2)/2`, increment `k`.
4. Return `k`.

## Complexity

- **Time:** O(n log n) for the sort.
- **Space:** O(n) for the sorted copy. The sum reaches about 10^14, so C# uses `long`.
