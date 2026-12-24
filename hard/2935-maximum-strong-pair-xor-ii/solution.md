# 2935. Maximum Strong Pair XOR II

**Difficulty:** Hard · **Tags:** Array, Hash Table, Bit Manipulation, Trie, Sliding Window · [Problem on LeetCode](https://leetcode.com/problems/maximum-strong-pair-xor-ii/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Same question as 2932: two values form a strong pair when their difference is at most the smaller one (a value may pair with itself), and we want the largest XOR over strong pairs. This time the array is large, so checking every pair is too slow.

## Idea

For `x <= y`, the condition `y - x <= x` is simply `y <= 2x`. After sorting, the partners of `y` among the values not larger than it are the ones in `[ceil(y / 2), y]`, which form a contiguous block that ends at `y`. As `y` grows, the left end of that block only moves right: a sliding window.

The best XOR partner of `y` inside a set of numbers is the classic binary-trie query (go bit by bit from the top, preferring the opposite bit). The window needs deletions too, so every trie node keeps a counter of how many window values pass through it; a branch with count 0 is treated as missing.

## Steps

1. Sort the values.
2. For each `y` in order: insert `y` into the trie, then remove values `x` from the left of the window while `2x < y`.
3. Query the trie for the largest `y ^ x` over the window and update the answer.
4. Return the best value.

## Complexity

- **Time:** O(n log n + n * B), with B = 20 bits.
- **Space:** O(n * B) trie nodes.
