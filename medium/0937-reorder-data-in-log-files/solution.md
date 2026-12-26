# 937. Reorder Data in Log Files

**Difficulty:** Medium · **Tags:** Array, String, Sorting · [Problem on LeetCode](https://leetcode.com/problems/reorder-data-in-log-files/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Each log is an identifier followed by words that are either all lowercase letters or all digits. Put every letter-log before every digit-log; order the letter-logs by their content, breaking ties by identifier; keep the digit-logs in the order they came.

## Idea

Split each log once at its first space. The first character after the space tells which kind it is. Digit-logs go to a list untouched, which keeps their order. Letter-logs are sorted by the pair (content, identifier). Then the two lists are joined. Comparisons must be plain character order, not locale-aware order.

## Steps

1. For each log, split into `ident` and `rest` at the first space.
2. If `rest` starts with a digit, append the log to `digits`; otherwise append `(rest, ident, log)` to `letters`.
3. Sort `letters` by `rest`, then by `ident`.
4. Return the logs of `letters` followed by `digits`.

## Complexity

- **Time:** O(n log n · m), where m is the length of a log (each comparison may scan a whole string).
- **Space:** O(n · m) for the split parts.
