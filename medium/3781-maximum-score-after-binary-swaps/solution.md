# 3781. Maximum Score After Binary Swaps

**Difficulty:** Medium · **Tags:** Array, String, Greedy, Heap (Priority Queue) · [Problem on LeetCode](https://leetcode.com/problems/maximum-score-after-binary-swaps/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Each index has a value and a bit. A `1` may swap with a `0` directly to its left, any number of times. The score is the sum of the values under the `1`s; maximize it.

## Idea

Ones only move left and can never pass each other, so the `k`-th one (from the left) can end on any position up to its own index, provided the earlier ones end even further left. A set of target positions is reachable exactly when, for every prefix, it holds no more targets than the prefix holds ones.

Greedy: sweep left to right, pushing each value into a max-heap. Every time a `1` is reached, the prefix gains one more slot, so pop the largest value still available and add it. Exchanging any choice for a larger available value never breaks the prefix condition, so this is optimal.

## Steps

1. Sweep the indexes from left to right.
2. Push `nums[i]` into a max-heap.
3. If `s[i]` is `1`, pop the maximum and add it to the score.

The score can exceed 32 bits, so use a 64-bit integer.

## Complexity

- **Time:** O(n log n) for the heap operations.
- **Space:** O(n) for the heap.
