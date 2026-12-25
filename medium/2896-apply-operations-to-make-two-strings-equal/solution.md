# 2896. Apply Operations to Make Two Strings Equal

**Difficulty:** Medium · **Tags:** String, Dynamic Programming · [Problem on LeetCode](https://leetcode.com/problems/apply-operations-to-make-two-strings-equal/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Two binary strings of the same length are given, plus a cost `x`. On `s1` you may flip any two positions for cost `x`, or flip two neighbouring positions for cost 1. Return the cheapest way to turn `s1` into `s2`, or -1 if it cannot be done.

## Idea

Only the positions where the strings differ matter; call them `p[0] < p[1] < ... < p[m-1]`. Each operation flips two bits, so the parity of the mismatch count never changes: if `m` is odd the answer is -1.

Each mismatch is fixed in one of two ways:

- **Paired by an `x` operation** with some other mismatch, anywhere. Charge `x/2` to each of the two mismatches. Since the partner can be any other mismatch charged the same way, the order does not matter.
- **Paired with the next mismatch by a chain of neighbour flips.** Flipping `p[i]..p[i+1]` one step at a time fixes both ends and leaves the middle unchanged, costing `p[i+1] - p[i]`. Pairing non-consecutive mismatches this way is never better, because it would cross an intermediate mismatch that could be paired more cheaply.

So `dp[i]`, the best cost for the first `i` mismatches, is `min(dp[i-1] + x/2, dp[i-2] + (p[i-1] - p[i-2]))`. To stay in integers, double every cost: use `x` and `2 * gap`, then halve the final result. The number of mismatches charged `x/2` is always even (the total is even and the gap pairs take two at a time), so the halved answer is an integer.

## Steps

1. Collect the mismatch positions. If their count is odd, return -1; if zero, return 0.
2. Set `dp[0] = 0`, `dp[1] = x` (doubled units).
3. For `i = 2..m`: `dp[i] = min(dp[i-1] + x, dp[i-2] + 2 * (p[i-1] - p[i-2]))`.
4. Return `dp[m] / 2`.

## Complexity

- **Time:** O(n).
- **Space:** O(n) for the mismatch list (the DP itself keeps two values).
