# 1328. Break a Palindrome

**Difficulty:** Medium · **Tags:** String, Greedy · [Problem on LeetCode](https://leetcode.com/problems/break-a-palindrome/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Change exactly one letter of a lowercase palindrome so that the result is no longer a palindrome and is as small as possible in dictionary order. Return an empty string when no such change exists.

## Idea

To get the smallest string we want to lower the earliest position we can, and the lowest letter is `'a'`. Lowering a letter in the left half always breaks the palindrome, because its mirror keeps the old letter. The middle letter of an odd-length string is its own mirror, so changing it never helps. If every left-half letter is already `'a'`, no change can make the string smaller; the least damage is to raise the very last letter to `'b'`.

## Steps

1. A string of length 1 stays a palindrome whatever we do, so return `""`.
2. Scan indices `0 .. n/2 - 1`. At the first letter that is not `'a'`, set it to `'a'` and return.
3. Otherwise set the last letter to `'b'` and return.

## Complexity

- **Time:** O(n).
- **Space:** O(n) for the mutable copy of the string.
