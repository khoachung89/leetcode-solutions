# 3833. Count Dominant Indices

**Difficulty:** Easy · **Tags:** Array, Enumeration · [Problem on LeetCode](https://leetcode.com/problems/count-dominant-indices/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Count the positions whose value is strictly larger than the average of all values to their right. The last position has nothing to its right and never counts.

## Idea

Walking from right to left, keep the sum of everything already passed; that is exactly the sum to the right of the current index, and the count is `n - 1 - i`. To avoid fractions, compare `nums[i] * count > sum` instead of `nums[i] > sum / count`.

## Steps

1. `suffix = 0`, `answer = 0`.
2. For `i` from `n - 1` down to 0: let `cnt = n - 1 - i`; if `cnt > 0` and `nums[i] * cnt > suffix`, increase `answer`. Then add `nums[i]` to `suffix`.
3. Return `answer`.

## Complexity

- **Time:** O(n).
- **Space:** O(1).
