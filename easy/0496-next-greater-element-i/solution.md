# 496. Next Greater Element I

**Difficulty:** Easy · **Tags:** Array, Hash Table, Stack, Monotonic Stack · [Problem on LeetCode](https://leetcode.com/problems/next-greater-element-i/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

`nums1` is a subset of `nums2` and all values are distinct. For each value of `nums1`, find the first value to its right in `nums2` that is larger, or -1 if none.

## Idea

Compute the next greater value for every element of `nums2` once, with a **monotonic stack**: the stack holds values that have not yet met a larger one, in decreasing order from bottom to top. When a new value `x` arrives, it is the answer for every smaller value on top of the stack; pop those and record `x`. Store the answers in a hash map, then look up each value of `nums1`.

## Steps

1. Walk `nums2`. For each `x`, while the top of the stack is smaller than `x`, pop it and map it to `x`. Then push `x`.
2. Values left in the stack have no greater element.
3. For each value in `nums1`, return its mapped value or -1.

## Complexity

- **Time:** O(n + m): each value of `nums2` is pushed and popped at most once.
- **Space:** O(m) for the stack and map, where `m = len(nums2)`.
