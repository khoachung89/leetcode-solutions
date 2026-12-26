# 1470. Shuffle the Array

**Difficulty:** Easy · **Tags:** Array · [Problem on LeetCode](https://leetcode.com/problems/shuffle-the-array/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

An array of length `2n` holds `x1..xn` followed by `y1..yn`. Return it rearranged as `x1, y1, x2, y2, ..., xn, yn`.

## Idea

The element that belongs at output position `2i` is `nums[i]`, and the one at `2i + 1` is `nums[i + n]`. With that index mapping one loop over `i` builds the answer directly.

## Steps

1. Allocate an output array of length `2n`.
2. For `i` from 0 to `n - 1`: write `nums[i]` at `2i` and `nums[i + n]` at `2i + 1`.
3. Return the output.

## Complexity

- **Time:** O(n).
- **Space:** O(n) for the output (O(1) extra).
