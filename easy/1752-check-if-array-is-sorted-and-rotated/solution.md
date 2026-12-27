# 1752. Check if Array Is Sorted and Rotated

**Difficulty:** Easy · **Tags:** Array · [Problem on LeetCode](https://leetcode.com/problems/check-if-array-is-sorted-and-rotated/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked
Decide whether the array could be a non-decreasing array that has been rotated by some number of positions (zero included). Duplicates are allowed.

## Idea
Read the array as a circle. A sorted array, rotated or not, goes down at most once when you walk all the way around, including the step from the last element back to the first. Two or more descents mean no rotation can sort it.

## Steps
1. Count the indices `i` where `nums[i] > nums[(i + 1) % n]`.
2. Return whether the count is at most 1.

## Complexity
- **Time:** O(n).
- **Space:** O(1).
