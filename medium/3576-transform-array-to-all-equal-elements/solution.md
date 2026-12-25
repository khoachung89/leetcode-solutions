# 3576. Transform Array to All Equal Elements

**Difficulty:** Medium · **Tags:** Array, Greedy · [Problem on LeetCode](https://leetcode.com/problems/transform-array-to-all-equal-elements/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

An array holds only 1 and -1. One operation negates two neighbouring elements. Decide whether at most `k` operations can make all elements equal.

## Idea

Try both targets, all 1 and all -1. Scanning left to right, once positions before `i` are correct, the only operation that can still change `nums[i]` without breaking them is the one on the pair `(i, i + 1)`. So the flips are forced: flip that pair exactly when `nums[i]` is wrong. At the end the last element either matches the target or it does not; if it does, the forced number of flips is also the minimum for that target.

## Steps

1. For each target in `{1, -1}`, copy the array and count `ops = 0`.
2. For `i` from 0 to n - 2: if `arr[i] != target`, negate `arr[i]` and `arr[i + 1]` and increase `ops`.
3. If `arr[n - 1] == target` and `ops <= k`, return true.
4. Return false.

## Complexity

- **Time:** O(n).
- **Space:** O(n) for the copy (O(1) by tracking only the carried sign).
