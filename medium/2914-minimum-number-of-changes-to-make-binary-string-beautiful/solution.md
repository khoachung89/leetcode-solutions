# 2914. Minimum Number of Changes to Make Binary String Beautiful

**Difficulty:** Medium · **Tags:** String · [Problem on LeetCode](https://leetcode.com/problems/minimum-number-of-changes-to-make-binary-string-beautiful/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

An even-length binary string is beautiful when it can be cut into pieces of even length that each use only one character. Find the fewest single-character flips that make the string beautiful.

## Idea

Any even-length block of equal characters is itself a run of length-2 blocks `00` or `11`. So a string is beautiful exactly when every aligned pair `(s[0], s[1])`, `(s[2], s[3])`, ... has two equal characters. The pairs do not interact, and a mismatched pair needs exactly one flip (either character), while a matched pair needs none. The answer is the number of mismatched aligned pairs.

## Steps

1. Walk `i = 0, 2, 4, ...`.
2. Count the positions where `s[i] != s[i + 1]`.
3. Return the count.

## Complexity

- **Time:** O(n).
- **Space:** O(1).
