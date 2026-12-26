# 287. Find the Duplicate Number

**Difficulty:** Medium · **Tags:** Array, Two Pointers, Binary Search, Bit Manipulation, Pigeonhole Principle, Floyd's Cycle Finding Algorithm · [Problem on LeetCode](https://leetcode.com/problems/find-the-duplicate-number/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

An array of length n + 1 holds values from 1 to n, so at least one value repeats (possibly many times). Return the repeated value without modifying the array and using only constant extra space.

## Idea

Read the array as a function `f(i) = nums[i]` and follow it from index 0: `0 -> nums[0] -> nums[nums[0]] -> ...`. Because every value is in `1..n`, we never return to index 0, and because there are only n + 1 indices, the walk must eventually loop. A value that appears twice means two different indices point to the same next node, and that node is exactly where the walk enters the cycle.

So the problem becomes "find the start of the cycle in a linked list", which Floyd's tortoise and hare solves in O(1) space:

1. Move `slow` one step and `fast` two steps until they meet inside the cycle.
2. Reset `slow` to the start. Move both one step at a time; they meet at the cycle entrance.

The second phase works because the distance from the start to the entrance equals the distance from the meeting point to the entrance (modulo the cycle length).

## Steps

1. `slow = fast = nums[0]`; repeat `slow = nums[slow]`, `fast = nums[nums[fast]]` until equal.
2. `slow = nums[0]`; repeat `slow = nums[slow]`, `fast = nums[fast]` until equal.
3. Return `slow`.

## Complexity

- **Time:** O(n). Both phases take a linear number of steps.
- **Space:** O(1).

A binary search on the value range (count how many entries are `<= mid`) is an O(n log n) alternative that also leaves the array untouched.
