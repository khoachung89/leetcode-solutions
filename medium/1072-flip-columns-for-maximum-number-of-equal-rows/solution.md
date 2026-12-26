# 1072. Flip Columns For Maximum Number of Equal Rows

**Difficulty:** Medium · **Tags:** Array, Hash Table, Matrix · [Problem on LeetCode](https://leetcode.com/problems/flip-columns-for-maximum-number-of-equal-rows/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

In a 0/1 matrix you may flip any set of whole columns. Find the largest number of rows that can end up with all cells equal (all 0s or all 1s) at the same time.

## Idea

Fix a set of column flips. A row becomes uniform only if the flipped columns are exactly the columns where the row has 1s (making it all 0s) or exactly where it has 0s (making it all 1s). So a set of flips makes a group of rows uniform together precisely when every row in the group is either the same pattern or its exact complement.

That turns the problem into counting: give each row a canonical key that is identical for a row and its complement, for example "flip the row so that it starts with 0". The answer is the size of the most common key.

## Steps

1. For each row, build the key: write `0` where the cell equals the row's first cell and `1` elsewhere.
2. Count the keys in a hash map.
3. Return the largest count.

## Complexity

- **Time:** O(m * n), every cell is read once to build the keys.
- **Space:** O(m * n) for the keys stored in the map.
