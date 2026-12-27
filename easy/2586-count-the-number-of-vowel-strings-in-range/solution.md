# 2586. Count the Number of Vowel Strings in Range

**Difficulty:** Easy · **Tags:** Array, String, Counting · [Problem on LeetCode](https://leetcode.com/problems/count-the-number-of-vowel-strings-in-range/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Among the words at indexes `left` through `right` (inclusive), count those that both begin and end with one of `a, e, i, o, u`.

## Idea

Each word is judged only by its first and last character, so one pass over the index range with a constant-time vowel test is enough. A one-letter vowel word such as `"u"` counts, since its first and last character are the same vowel.

## Steps

1. For each index `i` from `left` to `right`, check whether `words[i][0]` and the last character are vowels.
2. Count the words that pass both checks.

## Complexity

- **Time:** O(right - left + 1).
- **Space:** O(1).
