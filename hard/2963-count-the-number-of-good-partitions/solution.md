# 2963. Count the Number of Good Partitions

**Difficulty:** Hard · **Tags:** Array, Hash Table, Math, Combinatorics · [Problem on LeetCode](https://leetcode.com/problems/count-the-number-of-good-partitions/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Count the ways to cut an array into contiguous pieces so that no value shows up in two different pieces. The answer is taken modulo 10^9 + 7.

## Idea

All copies of a value must sit in the same piece, so the span from a value's first to its last occurrence can never be cut. Merging these spans splits the array into minimal blocks that are indivisible. Between two neighbouring blocks we may cut or not, freely and independently. With `b` blocks there are `b - 1` gaps, so the answer is `2^(b-1)`.

Counting blocks needs one pass: track `reach`, the furthest last occurrence of any value seen in the current block; when the index reaches `reach`, the block ends.

## Steps

1. Record the last index of every value.
2. Walk the array, setting `reach = max(reach, last[nums[i]])`; whenever `i == reach`, count a block.
3. Return `2^(blocks - 1) mod 10^9 + 7`.

## Complexity

- **Time:** O(n).
- **Space:** O(n) for the last-index map.
