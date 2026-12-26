# 3798. Largest Even Number

**Difficulty:** Easy · **Tags:** String · [Problem on LeetCode](https://leetcode.com/problems/largest-even-number/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked
A string holds only the digits 1 and 2. Delete some characters (keeping the order of the rest) so that the remaining digits form the largest possible even number; return it, or an empty string if no even number can be left.

## Idea
An even number here must end in `2`. Among numbers without leading zeros, more digits means larger, so we want to keep as many digits as possible. The last kept digit must be a `2`, so nothing after the **last** `2` of the string can be kept; everything up to and including it can. Keeping the whole prefix `s[0..last2]` is therefore the longest choice, and it is the only choice of that length, so it is the largest. With no `2` at all the answer is empty.

## Steps
1. Find the index `p` of the last `'2'` (`-1` if none).
2. Return `s[0..p]` (empty when `p = -1`).

## Complexity
- **Time:** O(n).
- **Space:** O(n) for the returned string.
