# 3668. Restore Finishing Order

**Difficulty:** Easy · **Tags:** Array, Hash Table · [Problem on LeetCode](https://leetcode.com/problems/restore-finishing-order/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Given the full finishing order of a race and a list of your friends' ids, return your friends' ids in the order they finished.

## Idea

Put the friends in a hash set and keep the ids of `order` that belong to it; filtering preserves the finishing order.

## Steps

1. Build a set of friend ids.
2. Return the elements of `order` that are in the set, in order.

## Complexity

- **Time:** O(n).
- **Space:** O(m) for the set of `m` friends.
