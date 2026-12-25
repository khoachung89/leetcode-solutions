# 3137. Minimum Number of Operations to Make Word K-Periodic

**Difficulty:** Medium · **Tags:** Hash Table, String, Counting · [Problem on LeetCode](https://leetcode.com/problems/minimum-number-of-operations-to-make-word-k-periodic/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

The string is cut into aligned blocks of length `k`. One operation overwrites one block with a copy of another block. Find the fewest operations that make every block the same.

## Idea

Each operation fixes exactly one block, and a block that already equals the final pattern never needs touching. The final pattern must be one of the existing blocks (we can only copy blocks), so pick the block that occurs most often and rewrite all the others.

## Steps

1. Split `word` into `n / k` blocks starting at indices `0, k, 2k, ...`.
2. Count how many times each block appears with a hash map.
3. Return `n / k - maxCount`.

## Complexity

- **Time:** O(n), each character is hashed once as part of its block.
- **Space:** O(n) for the stored blocks.
