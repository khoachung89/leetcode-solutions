# 2781. Length of the Longest Valid Substring

**Difficulty:** Hard · **Tags:** Array, Hash Table, String, Sliding Window · [Problem on LeetCode](https://leetcode.com/problems/length-of-the-longest-valid-substring/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Given a string and a list of forbidden words, find the longest substring that contains none of the forbidden words as a substring of its own, and return its length (0 if every character is itself forbidden).

## Idea

Use a sliding window `[left, right]` that never contains a forbidden word. When `right` moves one step, the only new substrings are those ending at `right`, and a forbidden word is at most 10 characters long, so only the last 10 starts need checking against a hash set. Scan the starts from `right` leftwards: the first (shortest) forbidden match at `start` forces `left = start + 1`, and any longer match starts further left, so it is cut off too. Starts left of `left` were already excluded, so the scan stops there.

## Steps

1. Put the forbidden words in a set and note the longest length `L`.
2. `left = 0`. For each `right`:
   - For `start` from `right` down to `max(left, right - L + 1)`: if `word[start..right]` is forbidden, set `left = start + 1` and stop.
   - Update the answer with `right - left + 1`.
3. Return the answer.

## Complexity

- **Time:** O(n * L^2) with L <= 10: up to L substrings of length up to L per position (plus O(total forbidden length) to build the set).
- **Space:** O(total length of the forbidden words).
