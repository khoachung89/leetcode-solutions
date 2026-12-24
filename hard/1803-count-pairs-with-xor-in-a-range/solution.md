# 1803. Count Pairs With XOR in a Range

**Difficulty:** Hard · **Tags:** Array, Bit Manipulation, Trie · [Problem on LeetCode](https://leetcode.com/problems/count-pairs-with-xor-in-a-range/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Count the index pairs `i < j` whose values, XORed together, land between `low` and `high` inclusive.

## Idea

A range count is a difference of two "below a limit" counts: `#(xor <= high) - #(xor < low) = less(high + 1) - less(low)`. For one number `x`, the count of earlier numbers `y` with `x ^ y < limit` can be read from a binary trie of the earlier numbers, walking from the top bit down. At a bit where `limit` has a 1, every `y` whose bit equals `x`'s bit gives an XOR bit of 0, so that whole subtree is already smaller: add its size and follow the other branch to keep matching `limit`. Where `limit` has a 0, the XOR bit must also be 0, so follow the equal branch only.

## Steps

1. Build a trie over 15 bits (values are below 2^15) that stores in every node how many numbers pass through it.
2. For each `x` in order: add `less(x, high + 1) - less(x, low)` to the answer, then insert `x`. Querying before inserting counts each pair once.
3. `less(x, limit)` walks bits from high to low as described, stopping early when the branch it needs is missing.

## Complexity

- **Time:** O(n · B) with B = 15 bits.
- **Space:** O(n · B) trie nodes.
