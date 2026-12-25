# 941. Valid Mountain Array

**Difficulty:** Easy · **Tags:** Array · [Problem on LeetCode](https://leetcode.com/problems/valid-mountain-array/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Decide whether an array strictly rises to a single peak and then strictly falls, with at least one step up and at least one step down.

## Idea

Simulate climbing the mountain. Walk forward while each value is strictly smaller than the next; that stops at the peak. The peak must be neither the first nor the last element. Then walk forward while values strictly decrease; the array is a mountain exactly when this walk reaches the end. Any flat step or a second rise stops the walk early.

## Steps

1. Move `i` forward while `arr[i] < arr[i + 1]`.
2. If `i` is 0 or the last index, return false.
3. Move `i` forward while `arr[i] > arr[i + 1]`.
4. Return whether `i` is the last index.

## Complexity

- **Time:** O(n), one pass.
- **Space:** O(1).
