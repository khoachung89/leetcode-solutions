# 2734. Lexicographically Smallest String After Substring Operation

**Difficulty:** Medium · **Tags:** String, Greedy · [Problem on LeetCode](https://leetcode.com/problems/lexicographically-smallest-string-after-substring-operation/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

You must pick exactly one non-empty substring and shift every letter in it one step back in the alphabet (`'a'` wraps around to `'z'`). Return the smallest string, in dictionary order, that this can produce.

## Idea

Shifting a letter other than `'a'` makes it smaller; shifting an `'a'` makes it `'z'`, the worst possible change. Dictionary order is decided by the first position that changes, so:

- Leading `'a'`s should be left alone.
- At the first non-`'a'` letter, start the substring, and keep extending it while the letters are not `'a'`: every extra letter becomes smaller. Stop before the next `'a'`, because touching it would make the string larger.
- If the string is all `'a'`s, some `'a'` must still become `'z'`. Changing the last one affects the least significant position.

## Steps

1. Skip the leading `'a'`s.
2. If nothing is left, replace the last character with `'z'` and return.
3. Otherwise decrement every character from there until the next `'a'` or the end.

## Complexity

- **Time:** O(n).
- **Space:** O(n) for the mutable copy of the string.
