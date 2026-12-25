# 2615. Sum of Distances

**Difficulty:** Medium · **Tags:** Array, Hash Table, Prefix Sum · [Problem on LeetCode](https://leetcode.com/problems/sum-of-distances/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

For every index `i`, sum `|i - j|` over all other indices `j` holding the same value as `nums[i]`. Return these sums as an array.

## Idea

Only indices with equal values interact, so group the indices by value (each group is naturally sorted). Inside a group of indices `idx[0] < idx[1] < ... < idx[m-1]`, the element at position `t` is to the right of the `t` earlier ones and to the left of the `m - t - 1` later ones. With the sum of the earlier indices `L` and the group total `T`:

- left part: `idx[t] * t - L`
- right part: `(T - L - idx[t]) - idx[t] * (m - t - 1)`

Walking each group once while accumulating `L` gives every answer in O(1).

## Steps

1. Map each value to the list of its indices.
2. For each list: compute `T`; walk it with a running `L`, store left + right at `ans[idx[t]]`, then add `idx[t]` to `L`.
3. Return `ans` (64-bit values: a sum can exceed 2^31).

## Complexity

- **Time:** O(n).
- **Space:** O(n) for the groups.
