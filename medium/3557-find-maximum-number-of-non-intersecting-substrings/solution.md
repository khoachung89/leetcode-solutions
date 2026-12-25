# 3557. Find Maximum Number of Non Intersecting Substrings

**Difficulty:** Medium · **Tags:** Hash Table, String, Dynamic Programming, Greedy · [Problem on LeetCode](https://leetcode.com/problems/find-maximum-number-of-non-intersecting-substrings/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Pick as many non-overlapping substrings as possible, each at least four characters long and with the same first and last letter. Return how many.

## Idea

This is interval scheduling: among all valid pieces that start after the last chosen one, take the one that ends earliest. While scanning, remember for each letter its first position since the last cut. At index `i` with letter `c`, a valid piece ends here exactly when that first position is at least 3 before `i`; using the first occurrence is best because it gives the longest piece ending at `i`. Ending as early as possible never hurts the pieces that follow, so cut immediately and forget everything before.

## Steps

1. Keep `first`, a map from letter to its first index since the last cut.
2. For each index `i`: if the letter is new, record it; otherwise, if `i - first + 1 >= 4`, count a piece and clear the map.
3. Return the count.

## Complexity

- **Time:** O(n).
- **Space:** O(1) (26 letters).
