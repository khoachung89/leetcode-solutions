# 3886. Sum of Sortable Integers

**Difficulty:** Hard · **Tags:** Array, Math, Sorting, Enumeration · [Problem on LeetCode](https://leetcode.com/problems/sum-of-sortable-integers/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

For every divisor `k` of the array length, cut the array into consecutive blocks of length `k` and rotate each block any way you like. Add up the values of `k` for which some choice of rotations makes the whole array non-decreasing.

## Idea

For a fixed `k`, each block must end up sorted, and a block can be rotated into sorted order exactly when it is "cyclically sorted": it has no descent (`x[i] > x[i+1]`), or exactly one descent and its last value is at most its first. After rotation the block's minimum comes first and its maximum last, so the blocks fit together when each block's maximum is at most the next block's minimum.

To check a block in O(1), precompute `nxt[i]`, the first descent at or after index `i`. If `nxt[s]` is past the block, the block is already sorted (min at its start, max at its end). Otherwise the descent at `t` must be the only one (`nxt[t+1]` past the block) and the wrap condition must hold; then the max is `x[t]` and the min is `x[t+1]`.

## Steps

1. Build `nxt` from right to left.
2. For each divisor `k` of `n`, walk the `n / k` blocks, get each block's min and max as above (or reject), and compare with the previous block's max.
3. Add `k` to the answer when all blocks pass.

## Complexity

- **Time:** O(n + σ(n)), where σ(n) (the sum of the divisors' block counts `n / k`) is O(n log log n).
- **Space:** O(n) for `nxt`.
