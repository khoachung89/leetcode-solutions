# 2207. Maximize Number of Subsequences in a String

**Difficulty:** Medium · **Tags:** String, Greedy, Prefix Sum · [Problem on LeetCode](https://leetcode.com/problems/maximize-number-of-subsequences-in-a-string/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Given a text and a two-letter pattern, insert one letter (either letter of the pattern) anywhere in the text so that the pattern occurs as a subsequence as many times as possible. Return that maximum count.

## Idea

Two separate facts:

1. **Counting existing occurrences.** Scan left to right keeping `count_first`, the number of `pattern[0]` seen so far. Each `pattern[1]` adds `count_first` pairs. Checking `pattern[1]` *before* counting the current character as `pattern[0]` handles the case where both letters are equal (a letter cannot pair with itself).
2. **The best insertion.** A new `pattern[0]` gains one pair per `pattern[1]` after it, so the best place is the very front, gaining `count_second`. A new `pattern[1]` is best at the very end, gaining `count_first`. Take the larger gain.

The count can reach about 5 * 10^9, so C# uses `long`.

## Steps

1. Scan the text; for each char, if it equals `pattern[1]` add `count_first` to `pairs` and increment `count_second`; then if it equals `pattern[0]` increment `count_first`.
2. Return `pairs + max(count_first, count_second)`.

## Complexity

- **Time:** O(n).
- **Space:** O(1).
