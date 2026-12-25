# 4058. Maximum Pulse Value After One Subarray Rotation

**Difficulty:** Medium · **Tags:** Array, Dynamic Programming, Prefix Sum · [Problem on LeetCode](https://leetcode.com/problems/maximum-pulse-value-after-one-subarray-rotation/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked
The pulse of an array is its alternating sum `a[0] - a[1] + a[2] - ...`. You may rotate one subarray of length at least 2 left by one position (its first element moves to its end), or do nothing. Return the largest pulse you can reach.

## Idea
Write `sign(t) = +1` for even `t` and `-1` for odd `t`, `w[t] = sign(t) * nums[t]`, and prefix sums `W`. Rotating `[l..r]` moves every element of `(l..r]` one step left, which flips its sign, and puts `nums[l]` at index `r`. The change of the pulse is

`delta(l, r) = -2 * (W[r+1] - W[l+1]) + (sign(r) - sign(l)) * nums[l]`.

The last term is 0 when `l` and `r` have the same parity, `+2 * nums[l]` when `r` is even and `l` odd, and `-2 * nums[l]` when `r` is odd and `l` even. For a fixed `r`, the best `l < r` therefore maximizes one of three quantities that depend on `l` alone:
- `2 W[l+1]` over `l` with the same parity as `r`;
- `2 W[l+1] + 2 nums[l]` over odd `l` (when `r` is even);
- `2 W[l+1] - 2 nums[l]` over even `l` (when `r` is odd).

Keeping running maxima of these while sweeping `r` gives the best rotation in one pass. The answer is the original pulse plus the best gain, which is at least 0 because doing nothing is allowed.

## Steps
1. Sweep `r = 0..n-1`, maintaining `W[r+1]`.
2. For `r > 0`, gain candidate = (best matching maximum) `- 2 W[r+1]`; keep the largest.
3. Then add `l = r` to the running maxima of its parity.
4. Return `W[n] + max(0, best gain)` (64-bit).

## Complexity
- **Time:** O(n).
- **Space:** O(1).
