# 2210. Count Hills and Valleys in an Array

**Difficulty:** Easy · **Tags:** Array · [Problem on LeetCode](https://leetcode.com/problems/count-hills-and-valleys-in-an-array/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

A hill is a maximal run of equal values whose nearest different neighbours on both sides are smaller; a valley is one whose nearest different neighbours are both larger. A run with no different neighbour on one side is neither. Count hills and valleys, counting each run once.

## Idea

Equal neighbouring values belong to the same hill or valley, so collapse each run of equal values into one point. Then a point is a hill or valley exactly when it is strictly above or strictly below both neighbours.

No extra array is needed: walk the array, skip an index whose value equals the next one (the run is judged at its last element), and keep `left`, the value of the previous run. At the end of a run compare its value with `left` and with the next value, which is guaranteed to differ.

## Steps

1. `left = nums[0]`, `count = 0`.
2. For `i` from 1 to `n - 2`: if `nums[i] == nums[i + 1]`, continue.
3. If `nums[i]` is greater than both `left` and `nums[i + 1]`, or smaller than both, add one.
4. Set `left = nums[i]`.

## Complexity

- **Time:** O(n).
- **Space:** O(1).
