# 3223. Minimum Length of String After Operations

**Difficulty:** Medium · **Tags:** Hash Table, String, Counting · [Problem on LeetCode](https://leetcode.com/problems/minimum-length-of-string-after-operations/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

An operation picks a position whose letter also appears somewhere to its left and somewhere to its right, and deletes the nearest such copy on each side. Find the shortest length the string can reach.

## Idea

Each operation removes exactly two copies of one letter and needs at least three copies of it. Positions do not matter: as long as a letter occurs three or more times, its middle occurrence (any one that is not first or last) works. So every letter is independent. Starting from `c` copies and removing two at a time while at least three remain ends at 1 if `c` is odd and at 2 if `c` is even. Sum this over the letters.

## Steps

1. Count each letter.
2. For each letter that appears, add 1 if its count is odd, 2 if it is even.
3. Return the sum.

## Complexity

- **Time:** O(n).
- **Space:** O(1) (26 counters).
