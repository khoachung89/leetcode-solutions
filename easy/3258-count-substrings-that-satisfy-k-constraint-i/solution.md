# 3258. Count Substrings That Satisfy K-Constraint I

**Difficulty:** Easy · **Tags:** String, Sliding Window · [Problem on LeetCode](https://leetcode.com/problems/count-substrings-that-satisfy-k-constraint-i/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

A binary string is given together with `k`. Count the substrings in which the number of `0`s is at most `k` or the number of `1`s is at most `k`.

## Idea

If a substring is valid, every shorter substring inside it is valid too (its counts can only drop). So for each right end the valid starts form a suffix `left..right`, and `left` never moves backwards as `right` grows. A sliding window finds it: add `s[right]`, and while **both** counts exceed `k`, drop `s[left]`. Then all `right - left + 1` substrings ending at `right` are valid.

## Steps

1. `cnt = [0, 0]`, `left = 0`, `total = 0`.
2. For each `right`: increase the count of `s[right]`.
3. While `cnt[0] > k` and `cnt[1] > k`: decrease the count of `s[left]` and move `left` right.
4. Add `right - left + 1` to `total`.

## Complexity

- **Time:** O(n), each index enters and leaves the window once.
- **Space:** O(1).
