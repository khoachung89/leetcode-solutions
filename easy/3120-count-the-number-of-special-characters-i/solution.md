# 3120. Count the Number of Special Characters I

**Difficulty:** Easy · **Tags:** Hash Table, String · [Problem on LeetCode](https://leetcode.com/problems/count-the-number-of-special-characters-i/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

A letter is special when it shows up in the word both in lowercase and in uppercase, anywhere. Count the special letters.

## Idea

Only presence matters, not positions or counts. Put every character into a set, then check each of the 26 letters for both of its forms.

## Steps

1. Build a set of the characters of `word`.
2. For each letter `a` to `z`, count it if the set holds both the lowercase and the uppercase form.
3. Return the count.

## Complexity

- **Time:** O(n + 26).
- **Space:** O(1), at most 52 distinct characters.
