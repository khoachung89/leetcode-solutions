# 1287. Element Appearing More Than 25% In Sorted Array

**Difficulty:** Easy · **Tags:** Array · [Problem on LeetCode](https://leetcode.com/problems/element-appearing-more-than-25-in-sorted-array/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

A sorted integer array contains exactly one value whose copies make up more than a quarter of the array. Return that value.

## Idea

In a sorted array equal values sit in one contiguous run. A run of more than `n / 4` elements has length at least `n // 4 + 1`, so if it starts at index `i`, it still covers index `i + n // 4`. Conversely, `arr[i] == arr[i + n // 4]` means the whole stretch between them is that value, i.e. at least `n // 4 + 1` copies, which is more than `n / 4`. So the first index where an element equals the element `n // 4` places later gives the answer.

## Steps

1. `step = n // 4`.
2. For `i` from 0 while `i + step < n`: if `arr[i] == arr[i + step]`, return `arr[i]`.

For tiny arrays `step` is 0 and the first element is returned, which is correct (with n < 4 one element is already more than 25%).

## Complexity

- **Time:** O(n).
- **Space:** O(1).
