# 1370. Increasing Decreasing String

**Difficulty:** Easy · **Tags:** Hash Table, String, Counting · [Problem on LeetCode](https://leetcode.com/problems/increasing-decreasing-string/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Rebuild a string by repeatedly taking the letters in ascending order (one copy of each distinct letter still available), then in descending order, and so on, until every character has been used.

## Idea

The procedure only ever asks "which letters still have copies left?", so the order of characters in the input does not matter: a count per letter is all we need. One upward sweep over `a..z` takes one copy of every letter with a positive count, which is exactly the "smallest, then next larger, ..." phase; a downward sweep `z..a` is the other phase. Alternate the two sweeps until the output is as long as the input.

## Steps

1. Count the 26 letters.
2. While the output is shorter than `s`: sweep `a` to `z`, appending each letter whose count is positive and decrementing it; then sweep `z` to `a` the same way.
3. Return the output.

## Complexity

- **Time:** O(n + 26 * k) where `k` is the number of rounds (at most the largest letter count), so O(26 * n) at worst.
- **Space:** O(26) besides the output.
