# 3794. Reverse String Prefix

**Difficulty:** Easy · **Tags:** Two Pointers, String · [Problem on LeetCode](https://leetcode.com/problems/reverse-string-prefix/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked
Turn the first `k` characters of a string around and leave the rest untouched.

## Idea
Reversing a segment in place is the classic two-pointer swap: one pointer at the start of the prefix, one at its last character (`k - 1`), swap and move both inward until they meet. Strings are immutable in all four languages, so we work on a character array.

## Steps
1. Copy the string to a character array.
2. With `i = 0` and `j = k - 1`, swap `chars[i]` and `chars[j]` while `i < j`, moving both inward.
3. Join the array back into a string.

## Complexity
- **Time:** O(n) to copy the string (the swaps take O(k)).
- **Space:** O(n) for the character array.
