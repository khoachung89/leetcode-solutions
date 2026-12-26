# 2182. Construct String With Repeat Limit

**Difficulty:** Medium · **Tags:** Hash Table, String, Greedy, Heap (Priority Queue), Counting · [Problem on LeetCode](https://leetcode.com/problems/construct-string-with-repeat-limit/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Using the letters of `s` (each at most as many times as it appears, not necessarily all of them), build the lexicographically largest string in which no letter appears more than `repeatLimit` times in a row.

## Idea

Greedy from the largest letter. Lexicographic order rewards putting the biggest letter possible at every position, so:

- write the largest remaining letter as many times as allowed (`min(count, repeatLimit)`);
- if copies of it remain, we are forced to break the run with something smaller. Use exactly **one** copy of the next largest available letter, because the big letter should come back as soon as possible;
- if no smaller letter is left, the remaining copies can never be placed: stop.

Counting the 26 letters replaces a heap: the largest letter is a pointer that only moves down, and the separator is found by scanning below it.

## Steps

1. Count each letter.
2. `i = 25`. While `i >= 0`:
   - if `cnt[i] == 0`, move `i` down;
   - otherwise append `min(cnt[i], repeatLimit)` copies of letter `i`;
   - if copies of `i` remain, find the largest `j < i` with `cnt[j] > 0`; if none, stop; else append one letter `j`.
3. Return the built string.

## Complexity

- **Time:** O(26 · n) in the worst case (each separator search scans at most 26 letters); in practice O(n).
- **Space:** O(1) besides the output.
