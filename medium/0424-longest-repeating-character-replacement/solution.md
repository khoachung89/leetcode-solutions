# 424. Longest Repeating Character Replacement

**Difficulty:** Medium · **Tags:** Hash Table, String, Sliding Window · [Problem on LeetCode](https://leetcode.com/problems/longest-repeating-character-replacement/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Given an uppercase string and a budget `k`, we may change at most `k` characters. Return the length of the longest substring that can be made of a single repeated letter.

## Idea

A window can be made uniform when `window length - count of its most frequent letter <= k`. Slide a window over the string and keep that condition. The trick: we only care about windows longer than the best so far, so the window never needs to shrink. When it becomes invalid, move both ends by one, keeping its size. `max_freq` can then stay as the largest count seen so far; letting it be stale only means we do not grow until a truly better window appears. The final window size is the answer.

## Steps

1. Keep letter counts for the window `[left, right]` and `max_freq`.
2. For each `right`, add `s[right]` and update `max_freq`.
3. If `right - left + 1 - max_freq > k`, remove `s[left]` and advance `left` once.
4. Return `n - left`, the size of the window at the end.

## Complexity

- **Time:** O(n).
- **Space:** O(1), 26 counters.
