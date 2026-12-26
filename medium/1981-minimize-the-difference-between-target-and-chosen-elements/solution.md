# 1981. Minimize the Difference Between Target and Chosen Elements

**Difficulty:** Medium · **Tags:** Array, Dynamic Programming, Matrix · [Problem on LeetCode](https://leetcode.com/problems/minimize-the-difference-between-target-and-chosen-elements/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Pick exactly one number from every row of a matrix of small positive integers. Return the smallest possible absolute difference between the sum of the picks and a given target.

## Idea

Trying every combination is exponential, but sums are small, so track the **set of reachable sums** row by row (a subset-sum style DP).

The set can be pruned: among sums already above `target`, only the smallest one matters, because adding more positive values only moves sums further up and away. So keep:

- `reach[s]` for every `s <= target`;
- `over`, the smallest reachable sum greater than `target`.

For a new row with sorted distinct values: each reachable `s` produces `s + v`; values that stay `<= target` mark `next[s + v]`, and the first one that goes over updates `over` (the rest are larger, so the loop can stop). The old `over` moves to `over + min(row)`.

At the end the answer is the smaller of `target - (largest reachable s)` and `over - target`.

## Steps

1. `reach = {0}`, `over = infinity`.
2. For each row: sort its distinct values; build `next` and `newOver = over + vals[0]` as described.
3. Answer `min(over - target, target - max{s : reach[s]})`.

## Complexity

- **Time:** O(m * target * n) in the worst case (m rows, n columns), plus sorting each row.
- **Space:** O(target).
