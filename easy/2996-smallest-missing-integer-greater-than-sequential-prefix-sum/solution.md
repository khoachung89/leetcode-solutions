# 2996. Smallest Missing Integer Greater Than Sequential Prefix Sum

**Difficulty:** Easy · **Tags:** Array, Hash Table, Sorting · [Problem on LeetCode](https://leetcode.com/problems/smallest-missing-integer-greater-than-sequential-prefix-sum/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Take the longest prefix of the array in which every element is one more than the previous. Let S be its sum. Return the smallest integer at least S that does not appear in the array.

## Idea

Two independent steps: a scan for the consecutive prefix, then a search upward from S. A hash set makes each "is it present?" check O(1), and the search moves at most n + 1 times because only n values can block it.

## Steps

1. Start with `total = nums[0]`; keep adding `nums[i]` while `nums[i] == nums[i-1] + 1`.
2. Put all values in a set.
3. Increase `total` while it is in the set, then return it.

## Complexity

- **Time:** O(n).
- **Space:** O(n) for the set.
