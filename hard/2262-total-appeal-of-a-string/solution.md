# 2262. Total Appeal of A String

**Difficulty:** Hard · **Tags:** Hash Table, String, Dynamic Programming · [Problem on LeetCode](https://leetcode.com/problems/total-appeal-of-a-string/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

The appeal of a string is the number of different letters in it. Add up the appeal of every substring of `s`.

## Idea

Instead of computing each substring's appeal (O(n²) substrings), ask how much each **position** contributes to the total. A letter should be counted once per substring, so charge it to its **first** copy inside the substring.

Position `i` is the first copy of `s[i]` in a substring exactly when the substring starts after the previous occurrence of the same letter (`last`, or `-1` if none) and no later than `i`, and ends anywhere from `i` on. That gives `(i - last) * (n - i)` substrings, and each adds exactly 1 for this position. Summing this over all positions counts every distinct letter of every substring exactly once.

The total can reach about 10^11 for n = 10^5, so C# uses `long`; JavaScript numbers are still exact at that size.

## Steps

1. Keep `last[c]`, the latest index of letter `c`, starting at `-1`.
2. For each `i`, add `(i - last[s[i]]) * (n - i)` to the total, then set `last[s[i]] = i`.
3. Return the total.

## Complexity

- **Time:** O(n).
- **Space:** O(1) (26 counters).
