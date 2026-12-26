# 2932. Maximum Strong Pair XOR I

**Difficulty:** Easy · **Tags:** Array, Hash Table, Bit Manipulation, Trie, Sliding Window · [Problem on LeetCode](https://leetcode.com/problems/maximum-strong-pair-xor-i/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Two values `x` and `y` from the array form a strong pair when their difference is no larger than the smaller of the two (a value may pair with itself). Among all strong pairs, return the largest bitwise XOR.

## Idea

The array is tiny, so checking every pair is enough. For each pair `(i, j)` with `i <= j`, test `|x - y| <= min(x, y)` and keep the largest `x ^ y` among the pairs that pass. A value paired with itself is always strong and gives XOR 0, so the answer is never below 0.

The condition is equivalent to "the larger value is at most twice the smaller", which is what the harder version (2935) exploits with a sorted sliding window and a binary trie.

## Steps

1. `best = 0`.
2. For every `i <= j`, if `|nums[i] - nums[j]| <= min(nums[i], nums[j])`, update `best` with `nums[i] ^ nums[j]`.
3. Return `best`.

## Complexity

- **Time:** O(n^2) pairs.
- **Space:** O(1).
