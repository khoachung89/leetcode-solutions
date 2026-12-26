# 1562. Find Latest Group of Size M

**Difficulty:** Medium · **Tags:** Array, Hash Table, Binary Search, Simulation · [Problem on LeetCode](https://leetcode.com/problems/find-latest-group-of-size-m/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

A binary string of length `n` starts as all zeros, and a permutation tells which position turns to 1 at each step. Find the last step after which some maximal block of consecutive ones has length exactly `m`, or -1 if that never happens.

## Idea

Setting one bit only ever joins the block on its left (if any), the new bit and the block on its right into one bigger block. To merge in O(1) we store, at the two end cells of every block, that block's length. When position `p` turns on, the block to its left ends at `p - 1` and the one to its right starts at `p + 1`, so their lengths are read directly; the new block runs from `p - left` to `p + right`, and we write its length at those two ends. Inner cells are never read again, so they may hold stale values. Alongside, keep a counter of how many blocks currently have length `m`: the two absorbed blocks leave the count if they had length `m`, the new block joins it if it has length `m`. Whenever the counter is positive, the current step is a candidate answer.

## Steps

1. If `m == n`, return `n`: only the final step creates a block of length `n`.
2. Keep an array `length` of size `n + 2` (padding avoids bounds checks) and a counter `count = 0`.
3. For each step, with position `p`: read `left = length[p-1]`, `right = length[p+1]`, set `size = left + right + 1`, and write `size` at `p - left` and `p + right`.
4. Decrease `count` for each of `left`, `right` equal to `m`; increase it if `size == m`.
5. If `count > 0`, remember the step number. Return the last remembered step, or -1.

## Complexity

- **Time:** O(n), constant work per step.
- **Space:** O(n) for the length array.
