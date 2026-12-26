# 2116. Check if a Parentheses String Can Be Valid

**Difficulty:** Medium · **Tags:** String, Stack, Greedy, Bracket Sequences · [Problem on LeetCode](https://leetcode.com/problems/check-if-a-parentheses-string-can-be-valid/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Some characters of a bracket string are fixed and the others (marked `0` in `locked`) may be turned into either bracket. Decide whether some choice for the free positions makes the whole string a balanced bracket sequence.

## Idea

An odd length can never balance. For an even length, two necessary conditions are also sufficient:

- reading left to right, no prefix may contain more fixed `)` than (`(` + free cells) — otherwise some fixed `)` can never be matched;
- reading right to left, no suffix may contain more fixed `(` than (`)` + free cells).

If both scans pass, the free cells can be split greedily (the earlier ones become `(`, the later ones `)`) to make every prefix balance non-negative and the total zero. So two counter passes decide the answer.

## Steps

1. If the length is odd, return `false`.
2. Left pass: add 1 for a free cell or a fixed `(`, subtract 1 for a fixed `)`; fail if the counter drops below 0.
3. Right pass: the mirror image, with a free cell or a fixed `)` adding 1 and a fixed `(` subtracting 1.
4. Return `true` if both passes survive.

## Complexity

- **Time:** O(n), two linear scans.
- **Space:** O(1).
