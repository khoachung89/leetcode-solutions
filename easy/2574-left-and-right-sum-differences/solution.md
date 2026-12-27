# 2574. Left and Right Sum Differences

**Difficulty:** Easy · **Tags:** Array, Prefix Sum · [Problem on LeetCode](https://leetcode.com/problems/left-and-right-sum-differences/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked
For every index, compare the sum of the elements strictly before it with the sum of the elements strictly after it, and output the absolute difference of the two.

## Idea
Keep two running sums. Start with `left = 0` and `right = total`. At each index first remove the current element from `right` (it is not on the right of itself), record `|left - right|`, then add the element to `left` before moving on.

## Steps
1. `right = sum(nums)`, `left = 0`.
2. For each `x`: `right -= x`; append `|left - right|`; `left += x`.
3. Return the list.

## Complexity
- **Time:** O(n).
- **Space:** O(1) besides the output.
