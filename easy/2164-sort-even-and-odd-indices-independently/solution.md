# 2164. Sort Even and Odd Indices Independently

**Difficulty:** Easy · **Tags:** Array, Sorting · [Problem on LeetCode](https://leetcode.com/problems/sort-even-and-odd-indices-independently/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Rearrange an array so that the values sitting at even positions are in non-decreasing order among themselves, and the values at odd positions are in non-increasing order among themselves. Values never move between even and odd positions.

## Idea

The two parities never interact, so treat them as two separate lists: pull out the even-position values and the odd-position values, sort the first ascending and the second descending, then write them back interleaved (the `j`-th even slot is index `2j`, the `j`-th odd slot is index `2j + 1`).

## Steps

1. Collect `even = nums[0], nums[2], ...` and `odd = nums[1], nums[3], ...`.
2. Sort `even` ascending and `odd` descending.
3. Index `i` of the result takes `even[i / 2]` when `i` is even, else `odd[i / 2]`.

## Complexity

- **Time:** O(n log n) for the sorts (a counting sort would make it O(n + range)).
- **Space:** O(n) for the two lists and the output.
