# 4031. Find All Numbers Disappeared in an Array II

**Difficulty:** Medium · **Tags:** Array, Binary Search, Sorting · [Problem on LeetCode](https://leetcode.com/problems/find-all-numbers-disappeared-in-an-array-ii/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked
Return the maximal runs of integers in `[lower, upper]` that do not appear in the array, as `[start, end]` pairs in increasing order.

## Idea
Values are at most 10^5, so a presence table is enough. Scan `lower..upper`: whenever a missing number starts a run, extend it while numbers keep being missing, then output the run. Numbers outside the range are ignored and duplicates do not matter.

## Steps
1. Mark every value of `nums` that is at most `upper` in a boolean table.
2. Walk `x` from `lower` to `upper`; skip present values.
3. At a missing value, extend to the end of the missing run and record `[begin, x - 1]`.

## Complexity
- **Time:** O(len(nums) + upper).
- **Space:** O(upper).
