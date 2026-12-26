# 3637. Trionic Array I

**Difficulty:** Easy · **Tags:** Array · [Problem on LeetCode](https://leetcode.com/problems/trionic-array-i/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Decide whether the whole array goes strictly up, then strictly down, then strictly up again, each part having at least one step.

## Idea

Walk once: climb while the next element is larger, then descend while it is smaller, then climb again. The array qualifies exactly when every phase moved at least one step and the walk reached the last index. Equal neighbours stop a phase, so they correctly break the pattern.

## Steps

1. Advance `i` while `nums[i] < nums[i+1]`; record `p = i`.
2. Advance while `nums[i] > nums[i+1]`; record `q = i`.
3. Advance while `nums[i] < nums[i+1]`.
4. Return `0 < p < q < n-1` and `i == n-1`.

## Complexity

- **Time:** O(n).
- **Space:** O(1).
