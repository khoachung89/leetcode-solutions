# 3218. Minimum Cost for Cutting Cake I

**Difficulty:** Medium · **Tags:** Array, Two Pointers, Dynamic Programming, Greedy, Sorting · [Problem on LeetCode](https://leetcode.com/problems/minimum-cost-for-cutting-cake-i/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

A rectangular cake of `m x n` unit squares must be cut into single squares. Each horizontal line and each vertical line has its own price, and cutting along a line through a piece costs that line's price once for that piece. Find the smallest total cost.

## Idea

A line is paid once for every piece it has to go through. A horizontal line goes through as many pieces as there are column strips already separated by earlier vertical cuts, and vice versa. So an expensive line should be cut **early**, while it crosses few pieces, and cheap lines can wait until there are many pieces. An exchange argument makes this exact: if a cheaper line is cut just before a more expensive line of the other direction, swapping them never raises the cost. Hence cutting all lines in decreasing order of price (ties in any order) is optimal.

## Steps

1. Sort both price lists in decreasing order.
2. Keep `rows` and `cols`, the number of strips in each direction (both start at 1).
3. Merge the two lists like in merge sort, always taking the larger price. A horizontal line costs `price * cols` and increases `rows`; a vertical line costs `price * rows` and increases `cols`.
4. Return the accumulated cost.

## Complexity

- **Time:** O(m log m + n log n) for sorting.
- **Space:** O(m + n) for the sorted copies.
