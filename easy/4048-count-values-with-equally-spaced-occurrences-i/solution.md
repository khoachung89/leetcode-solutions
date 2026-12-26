# 4048. Count Values With Equally Spaced Occurrences I

**Difficulty:** Easy · **Tags:** Array, Hash Table · [Problem on LeetCode](https://leetcode.com/problems/count-values-with-equally-spaced-occurrences-i/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked
Count the distinct values that occur exactly three times in the array, with the middle occurrence exactly halfway (by index) between the first and the last.

## Idea
Everything about a value depends only on the list of indices where it occurs. One pass builds that list for every value; then each list is checked on its own: length three and equal gaps.

## Steps
1. Scan the array and append each index to the list of its value.
2. For every list of length 3, compare `idx[1] - idx[0]` with `idx[2] - idx[1]`.
3. Count the lists that pass.

## Complexity
- **Time:** O(n).
- **Space:** O(n) for the index lists.
