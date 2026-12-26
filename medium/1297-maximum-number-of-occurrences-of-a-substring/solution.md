# 1297. Maximum Number of Occurrences of a Substring

**Difficulty:** Medium · **Tags:** Hash Table, String, Sliding Window · [Problem on LeetCode](https://leetcode.com/problems/maximum-number-of-occurrences-of-a-substring/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Among all substrings whose length is between `minSize` and `maxSize` and which use at most `maxLetters` distinct letters, find how many times the most frequent one occurs (overlapping occurrences count). Return 0 if none qualifies.

## Idea

`maxSize` is a distraction. Take any qualifying substring `t` longer than `minSize`. Its first `minSize` characters form a shorter substring `p` that uses no more distinct letters than `t`, so `p` also qualifies, and every occurrence of `t` starts an occurrence of `p`. So `p` occurs at least as often as `t`: the best count is always reached by a substring of length exactly `minSize`.

That leaves a fixed-length sliding window: keep counts of the 26 letters and the number of distinct letters in the window as it slides, and whenever the window qualifies, count its text in a hash map.

## Steps

1. Slide a window of length `minSize` over `s`, adding the new character and removing the one that drops out, keeping `distinct` up to date.
2. When the window is full and `distinct <= maxLetters`, increment the map entry for its text and update the best count.
3. Return the best count (0 if no window qualified).

## Complexity

- **Time:** O(n · minSize), for slicing and hashing each window (`minSize` is at most 26).
- **Space:** O(n · minSize) for the map.
