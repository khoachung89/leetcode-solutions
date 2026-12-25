# 4071. Minimum Rotations to Dial a Number II

**Difficulty:** Medium · **Tags:** none listed yet · [Problem on LeetCode](https://leetcode.com/problems/minimum-rotations-to-dial-a-number-ii/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked
As in part I, dial the digits of `s` on a circular 0-9 dial starting from 0, but first you may reverse one suffix of `s`. Return the smallest possible total number of steps.

## Idea
The cost is the sum of ring distances between consecutive digits of `0, s[0], ..., s[n-1]`. Reversing the suffix starting at `k` keeps the prefix and its steps unchanged, and the steps inside the suffix are the same pairs walked backwards, which cost the same because the ring distance is symmetric. Only one step changes: the step into the suffix, from `prev` (the digit before position `k`, or the starting 0) used to go to `s[k]` and now goes to `s[n-1]`.

So the new cost is `total - dist(prev, s[k]) + dist(prev, s[n-1])`, and we just take the best `k` (or no reversal).

## Steps
1. Compute the plain dialing cost `total`.
2. For each `k`, with `prev` the digit before it (0 for `k = 0`), compute the change `dist(prev, s[n-1]) - dist(prev, s[k])`.
3. Return `total + min(0, smallest change)`.

## Complexity
- **Time:** O(n).
- **Space:** O(n) for the digits (O(1) possible).
