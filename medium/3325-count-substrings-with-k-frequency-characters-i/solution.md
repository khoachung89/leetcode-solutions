# 3325. Count Substrings With K-Frequency Characters I

**Difficulty:** Medium · **Tags:** Hash Table, String, Sliding Window · [Problem on LeetCode](https://leetcode.com/problems/count-substrings-with-k-frequency-characters-i/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Count the substrings in which at least one letter appears `k` or more times.

## Idea

If `s[l..r]` qualifies, so does every longer substring starting at `l`. Use a sliding window that grows to the right: the moment the letter just added reaches `k` occurrences, every end from `r` to `n - 1` works for the current `l`, so count `n - r` of them and move `l` forward. Only the newly added letter can have reached `k`, so the loop condition watches just that letter.

## Steps

1. Keep letter counts for the window `[left, right]`.
2. Add `s[right]`. While its count is at least `k`, add `n - right` to the answer, drop `s[left]` and advance `left`.
3. Return the total.

## Complexity

- **Time:** O(n), each index enters and leaves the window once.
- **Space:** O(1) (26 counters).
