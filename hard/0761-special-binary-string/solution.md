# 761. Special Binary String

**Difficulty:** Hard · **Tags:** String, Divide and Conquer, Sorting · [Problem on LeetCode](https://leetcode.com/problems/special-binary-string/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

A special binary string has as many ones as zeros, and every prefix has at least as many ones as zeros (think of balanced parentheses with 1 = open, 0 = close). You may swap two adjacent non-empty special substrings any number of times. Return the lexicographically largest string you can reach.

## Idea

Split the string at the points where the running balance returns to zero: this gives the top-level special blocks. Each block has the form `"1" + inner + "0"`, where `inner` is special again. A swap of adjacent special substrings lets us reorder the top-level blocks in any order (adjacent swaps generate every permutation), and inside one block we can only rearrange the inner part, independently. So: first make every inner part as large as possible (recursion), wrap it back in `1...0`, then sort the blocks in descending order and concatenate. Sorting descending is optimal: a top-level block returns to balance 0 only at its very end, so no block is a proper prefix of another, and for such prefix-free pieces putting the larger one first always gives the larger concatenation.

## Steps

1. Scan with a balance counter; whenever it reaches 0, the block from the last cut to here is a top-level block.
2. Replace the block by `"1" + solve(inner) + "0"`.
3. Sort the blocks in descending order and join them.

## Complexity

- **Time:** O(n^2) in the worst case: each level of nesting rescans its substring, and sorting/concatenating strings costs O(n) per level.
- **Space:** O(n^2) worst case for the substrings created along the recursion (O(n) depth).
