# 2144. Minimum Cost of Buying Candies With Discount

**Difficulty:** Easy · **Tags:** Array, Greedy, Sorting · [Problem on LeetCode](https://leetcode.com/problems/minimum-cost-of-buying-candies-with-discount/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

A shop gives one candy free for every two you pay for, as long as the free one costs no more than the cheaper of the two. Find the least total you must pay to take every candy.

## Idea

Each free candy is "paid for" by two candies at least as expensive. To make the free candies as valuable as possible, sort prices from high to low and cut them into groups of three: in each group the two dearest are bought and the third, the cheapest of the group, is free. Any other grouping frees a candy that is no more expensive, so this greedy choice is optimal.

## Steps

1. Sort the prices in descending order.
2. Add every price except those at positions 2, 5, 8, ... (0-based index `i % 3 == 2`).
3. Return the sum.

## Complexity

- **Time:** O(n log n) for the sort.
- **Space:** O(n) for the sorted copy.
