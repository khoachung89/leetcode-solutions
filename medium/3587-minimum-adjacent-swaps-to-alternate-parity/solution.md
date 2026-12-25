# 3587. Minimum Adjacent Swaps to Alternate Parity

**Difficulty:** Medium · **Tags:** Array, Greedy · [Problem on LeetCode](https://leetcode.com/problems/minimum-adjacent-swaps-to-alternate-parity/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Using swaps of neighbouring elements, reorder an array of distinct integers so that even and odd values alternate. Return the fewest swaps, or `-1` if alternation is impossible.

## Idea

Only parity matters, so think of the array as a row of `E`s and `O`s. An alternating row is fully fixed by its first parity, and it needs exactly `ceil(n/2)` or `floor(n/2)` evens; if the even count fits neither pattern, the answer is `-1`.

For a fixed target pattern, the evens should keep their relative order (crossing two evens is a wasted swap), so the `i`-th even goes to the `i`-th even slot. Every adjacent swap that matters moves one even one step past an odd, so the cost is `sum |pos_i - slot_i|`. Try both patterns that fit and keep the cheaper one.

## Steps

1. Collect the indexes of the even values.
2. For `start` in `{0, 1}`: if the number of evens equals the number of slots `start, start + 2, ...`, add up `|evens[i] - (start + 2i)|`.
3. Return the smallest cost found, or `-1`.

## Complexity

- **Time:** O(n).
- **Space:** O(n) for the even positions.
