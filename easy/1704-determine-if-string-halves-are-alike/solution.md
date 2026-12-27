# 1704. Determine if String Halves Are Alike

**Difficulty:** Easy · **Tags:** String, Counting · [Problem on LeetCode](https://leetcode.com/problems/determine-if-string-halves-are-alike/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

A string of even length is cut into two equal halves. Decide whether both halves contain the same number of vowels, counting upper- and lower-case `a, e, i, o, u`.

## Idea

Only the difference between the two counts matters, so one counter is enough: add one for each vowel in the first half and subtract one for each vowel in the second. The halves match exactly when the counter ends at zero.

## Steps

1. Put the ten vowel characters in a set.
2. Walk the string; for a vowel at index `i`, add 1 if `i < n/2`, else subtract 1.
3. Return whether the balance is 0.

## Complexity

- **Time:** O(n).
- **Space:** O(1).
