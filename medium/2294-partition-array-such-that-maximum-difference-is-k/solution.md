# 2294. Partition Array Such That Maximum Difference Is K

**Difficulty:** Medium · **Tags:** Array, Greedy, Sorting · [Problem on LeetCode](https://leetcode.com/problems/partition-array-such-that-maximum-difference-is-k/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Split the numbers into as few groups as possible (any element can go to any group, order is irrelevant) so that inside each group the largest and smallest values differ by at most `k`.

## Idea

Since groups are just sets, sort the values. The smallest value `s` must belong to some group, and that group can hold only values in `[s, s + k]`. Putting **every** value of that window into this group never hurts: any of them placed elsewhere could be moved here without breaking anything. So the greedy is: open a group at the smallest unplaced value, absorb everything up to `s + k`, repeat. On the sorted list this is one pass.

## Steps

1. Sort `nums`.
2. Walk the sorted values, remembering `start`, the first value of the current group.
3. When a value exceeds `start + k` (or for the very first value), open a new group: count it and set `start` to that value.
4. Return the number of groups.

## Complexity

- **Time:** O(n log n) for the sort; the scan is O(n).
- **Space:** O(n) for the sorted copy (O(log n) if sorting in place).
