# 1793. Maximum Score of a Good Subarray

**Difficulty:** Hard · **Tags:** Array, Two Pointers, Binary Search, Stack, Monotonic Stack, Cartesian Tree · [Problem on LeetCode](https://leetcode.com/problems/maximum-score-of-a-good-subarray/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

The score of a contiguous piece of the array is its smallest value times its length. Among the pieces that contain index `k`, return the highest score.

## Idea

Every candidate piece contains `k`, so grow a window outward from `[k, k]`. At each step we must add either the left or the right neighbour. Adding the larger neighbour is never worse: the window's minimum falls as little as possible, and for every possible minimum value `m` the greedy window reaches the widest window around `k` whose values are all at least `m` before the minimum drops below `m`. So the best window for each minimum is visited, and checking the score after every step finds the answer.

This is the same quantity as "largest rectangle in a histogram" restricted to rectangles covering column `k`, which is why a monotonic stack also works; the two-pointer walk is simpler.

## Steps

1. `i = j = k`, `low = nums[k]`, `best = low`.
2. While the window can grow: look at `nums[i - 1]` and `nums[j + 1]` (use -1 past an edge).
3. Step toward the larger one, update `low` with the value added.
4. `best = max(best, low * (j - i + 1))`.
5. Return `best` after the window covers the whole array.

## Complexity

- **Time:** O(n), each step widens the window by one.
- **Space:** O(1).
