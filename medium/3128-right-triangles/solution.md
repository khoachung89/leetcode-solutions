# 3128. Right Triangles

**Difficulty:** Medium · **Tags:** Array, Hash Table, Math, Combinatorics, Counting · [Problem on LeetCode](https://leetcode.com/problems/right-triangles/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Count the triples of 1-cells in a binary grid where one cell shares its row with a second and its column with the third.

## Idea

Every such triple has exactly one corner cell, the one that sees the other two. Fix that corner: the other two are any other 1 in its row and any other 1 in its column. So the triples with this corner number `(rowOnes - 1) * (colOnes - 1)`.

## Steps

1. Count the ones in every row and every column.
2. For each cell holding 1, add `(rowOnes[i] - 1) * (colOnes[j] - 1)`.
3. Return the sum (it can exceed 32 bits, so use a 64-bit integer).

## Complexity

- **Time:** O(m * n).
- **Space:** O(m + n).
