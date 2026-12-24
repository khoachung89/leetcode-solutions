# 3219. Minimum Cost for Cutting Cake II

**Difficulty:** Hard · **Tags:** Array, Greedy, Sorting · [Problem on LeetCode](https://leetcode.com/problems/minimum-cost-for-cutting-cake-ii/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Same task as part I: cut an `m x n` cake into unit squares, where each line has a price paid once per piece it passes through, and minimise the total. Here the cake can have up to about 10^5 lines per direction, so the answer needs 64 bits.

## Idea

A line is paid once for each piece it crosses, and that number only grows as cuts of the other direction are made. Therefore an expensive line should be cut as early as possible. Swapping two adjacent cuts of different directions shows that putting the more expensive one first never hurts, so the optimal order is simply all lines by decreasing price. No DP is needed (part I's small limits would allow one, part II's do not).

## Steps

1. Sort both price lists.
2. Track `rows` and `cols`, the strips in each direction, both starting at 1.
3. Repeatedly take the larger remaining price: a horizontal line adds `price * cols` and increments `rows`; a vertical line adds `price * rows` and increments `cols`.
4. Return the 64-bit total.

## Complexity

- **Time:** O(m log m + n log n).
- **Space:** O(m + n) for the sorted copies.
