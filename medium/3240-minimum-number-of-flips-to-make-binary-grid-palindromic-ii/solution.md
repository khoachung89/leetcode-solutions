# 3240. Minimum Number of Flips to Make Binary Grid Palindromic II

**Difficulty:** Medium · **Tags:** Array, Two Pointers, Matrix · [Problem on LeetCode](https://leetcode.com/problems/minimum-number-of-flips-to-make-binary-grid-palindromic-ii/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Flip as few cells of a 0/1 grid as possible so that every row and every column is a palindrome and the total number of ones is a multiple of 4.

## Idea

With both rows and columns palindromic, the cells fall into independent mirror groups:
- groups of four cells `(i, j)`, `(i, n-1-j)`, `(m-1-i, j)`, `(m-1-i, n-1-j)` that must all be equal. Making the group all 0 or all 1 costs `min(ones, 4 - ones)`, and either choice adds a multiple of 4 ones;
- the centre cell when both sizes are odd. It is alone, so it adds 1 one if set; it has to be 0;
- pairs on the middle row (if m is odd) and the middle column (if n is odd). Each pair adds 0 or 2 ones, so these pairs decide the count modulo 4.

For the pairs, every pair whose cells differ needs one flip no matter what, and we can choose freely whether it becomes `00` or `11`. If there is at least one such pair, we use that freedom to fix the count modulo 4 at no extra cost. If there is none, the pairs already equal to `11` contribute a fixed number of ones; when that number is 2 modulo 4, we must turn one `11` pair into `00` for 2 more flips.

## Steps

1. Add `min(ones, 4 - ones)` for every group of four.
2. If both sizes are odd, add the centre cell's value.
3. Over the middle row and column pairs, count differing pairs `diff` and the ones in pairs that are already `11`.
4. If `diff > 0`, add `diff`; otherwise add 2 when those ones are 2 modulo 4.

## Complexity

- **Time:** O(m * n).
- **Space:** O(1).
