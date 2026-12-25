# 3638. Maximum Balanced Shipments

**Difficulty:** Medium · **Tags:** Array, Dynamic Programming, Stack, Greedy, Monotonic Stack · [Problem on LeetCode](https://leetcode.com/problems/maximum-balanced-shipments/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Cut out as many disjoint consecutive groups of parcels as possible such that each group's last parcel is strictly lighter than the heaviest parcel in that group. Parcels may be left out.

## Idea

Scan left to right and keep the maximum of the group being built. The first time a parcel is lighter than that maximum, the group can be closed right there. Closing as early as possible is optimal: any valid group in an optimal answer ends at or after this point, so ending ours here never leaves fewer parcels for the rest (an exchange argument). After closing, start a fresh group from the next parcel.

## Steps

1. Set `count = 0` and `best = 0` (maximum of the current group).
2. For each weight `w`: if `w < best`, increase `count` and reset `best = 0`; otherwise set `best = max(best, w)`.
3. Return `count`.

## Complexity

- **Time:** O(n).
- **Space:** O(1).
