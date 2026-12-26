# 3090. Maximum Length Substring With Two Occurrences

**Difficulty:** Easy · **Tags:** Hash Table, String, Sliding Window · [Problem on LeetCode](https://leetcode.com/problems/maximum-length-substring-with-two-occurrences/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Find the length of the longest substring in which no character appears more than twice.

## Idea

The condition "every count ≤ 2" survives shrinking a window, so a sliding window works. Extend the right end one character at a time and keep counts; if the new character now appears three times, move the left end forward until it is back to two. Only the character just added can break the rule, so the loop checks that one count. The window is always valid after the loop, so record its length.

## Steps

1. Keep a count per letter and a left pointer at 0.
2. For each right index, add its character; while that character's count exceeds 2, remove `s[left]` and advance `left`.
3. Update the best length with `right - left + 1`.

## Complexity

- **Time:** O(n): each pointer moves at most `n` times.
- **Space:** O(1): 26 counters.
