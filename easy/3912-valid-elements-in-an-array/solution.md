# 3912. Valid Elements in an Array

**Difficulty:** Easy · **Tags:** Array · [Problem on LeetCode](https://leetcode.com/problems/valid-elements-in-an-array/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked
Keep, in their original order, the elements that are strictly larger than everything before them or strictly larger than everything after them. The first and last elements always count.

## Idea
"Larger than everything on the left" means larger than the maximum of the left part, and the same on the right. The left maximum can be carried along during a forward scan, and the right maxima can be precomputed in one backward scan. Strictness matters: equal values block each other (`[5, 5, 5, 5]` keeps only the two ends).

## Steps
1. Backward pass: `rightMax[i]` = the largest value after index `i` (0 for the last index).
2. Forward pass with `leftMax` = the largest value seen before `i`.
3. Keep `nums[i]` if `i` is the first or last index, or `nums[i] > leftMax`, or `nums[i] > rightMax[i]`; then update `leftMax`.

## Complexity
- **Time:** O(n).
- **Space:** O(n) for the suffix maxima.
