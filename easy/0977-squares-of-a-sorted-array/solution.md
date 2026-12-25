# 977. Squares of a Sorted Array

**Difficulty:** Easy · **Tags:** Array, Two Pointers, Sorting · [Problem on LeetCode](https://leetcode.com/problems/squares-of-a-sorted-array/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

The input is sorted in non-decreasing order and may contain negatives. Return the squares of its elements, also sorted in non-decreasing order.

## Idea

Squaring then sorting costs O(n log n). Better: in a sorted array the value with the largest absolute value is always at one of the two ends (a very negative number on the left or a large positive one on the right). So the largest square is one of the two end squares. Compare them, write the bigger one into the last free slot of the result, and move that pointer inward. The result fills from the back in O(n).

## Steps

1. `lo = 0`, `hi = n - 1`, result array of size `n`.
2. For `pos` from `n - 1` down to 0: if `|nums[lo]| > |nums[hi]|`, write `nums[lo]²` and advance `lo`; otherwise write `nums[hi]²` and move `hi` back.
3. Return the result.

## Complexity

- **Time:** O(n).
- **Space:** O(n) for the output (O(1) extra).
