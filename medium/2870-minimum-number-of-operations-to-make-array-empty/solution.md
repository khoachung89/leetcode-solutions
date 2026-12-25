# 2870. Minimum Number of Operations to Make Array Empty

**Difficulty:** Medium · **Tags:** Array, Hash Table, Greedy, Counting · [Problem on LeetCode](https://leetcode.com/problems/minimum-number-of-operations-to-make-array-empty/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

One operation deletes either two or three equal elements. Find the fewest operations that empty the array, or -1 if that cannot be done.

## Idea

Different values never interact, so each value can be handled on its own using only how many times it occurs, `c`. We want to write `c` as a sum of 2s and 3s with as few terms as possible.

- `c = 1` cannot be written at all, so the answer is -1.
- Otherwise use as many 3s as possible: if `c % 3 == 0` that is `c / 3` terms; if `c % 3 == 1`, swap one 3 for two 2s (`4 = 2 + 2`), giving `c / 3 + 1`; if `c % 3 == 2`, add one 2, again `c / 3 + 1`.

All three cases equal `ceil(c / 3)`, which is clearly a lower bound because each operation removes at most 3 copies.

## Steps

1. Count each value.
2. If any count is 1, return -1.
3. Otherwise add `(c + 2) / 3` (integer division) for every count and return the sum.

## Complexity

- **Time:** O(n) to count.
- **Space:** O(d) for the counts, where d is the number of distinct values.
