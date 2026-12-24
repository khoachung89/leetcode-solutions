# 3077. Maximum Strength of K Disjoint Subarrays

**Difficulty:** Hard · **Tags:** Array, Dynamic Programming, Prefix Sum · [Problem on LeetCode](https://leetcode.com/problems/maximum-strength-of-k-disjoint-subarrays/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Choose exactly `k` (odd) non-overlapping subarrays, taken in left-to-right order. The `j`-th chosen subarray's sum is multiplied by `k - j + 1` and its sign alternates (`+` for odd `j`, `-` for even `j`). Maximise the total of these weighted sums.

## Idea

Once we know that a subarray is the `j`-th one, every element in it is simply multiplied by the fixed weight `w_j = (k - j + 1) · (-1)^(j+1)`. So the problem becomes: split some elements into `k` ordered groups of consecutive elements and add `x · w_j` for each element in group `j`.

Scan left to right and keep two rows of states for `j = 0..k`:

- `done[j]`: best total using `j` subarrays among the elements seen so far (the last one may have ended earlier).
- `open[j]`: best total where subarray `j` ends exactly at the current element.

For the next element `x`, subarray `j` either continues (`open[j]`) or starts here right after any earlier configuration with `j - 1` subarrays (`done[j - 1]`):

`open[j] = max(open[j], done[j - 1]) + x · w_j`, then `done[j] = max(done[j], open[j])`.

Looping `j` downwards lets both arrays be updated in place. The answer is `done[k]`. Starting with `done[0] = 0` and everything else "impossible" (minus infinity) forces exactly `k` non-empty subarrays.

## Steps

1. Initialise `done = [0, -inf, ...]`, `open = [-inf, ...]`.
2. For each element `x`, for `j = k..1`, apply the two updates above.
3. Return `done[k]`.

## Complexity

- **Time:** O(n · k), which the constraints bound by 10^6.
- **Space:** O(k).
