# 4006. Count Valid Prefixes

**Difficulty:** Easy · **Tags:** String, Counting · [Problem on LeetCode](https://leetcode.com/problems/count-valid-prefixes/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

For a binary string, count how many of its prefixes could be reordered into a string where neighbouring characters always differ.

## Idea

Only the counts of `0` and `1` matter once reordering is allowed. An alternating binary string interleaves the two characters, so its counts differ by at most one; conversely, with counts that differ by at most one we can always write the more frequent character first and alternate. So a prefix is valid exactly when `|zeros - ones| <= 1`.

## Steps

1. Keep `balance = zeros - ones`, starting at 0.
2. For each character, add 1 for `0` and subtract 1 for `1`.
3. If `|balance| <= 1` after this character, the prefix ending here is valid; count it.

## Complexity

- **Time:** O(n).
- **Space:** O(1).
