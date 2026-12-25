# 2587. Rearrange Array to Maximize Prefix Score

**Difficulty:** Medium · **Tags:** Array, Greedy, Sorting, Prefix Sum · [Problem on LeetCode](https://leetcode.com/problems/rearrange-array-to-maximize-prefix-score/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

We may reorder the array freely. The score of an order is how many of its prefix sums are strictly positive. Return the best score.

## Idea

The `i`-th prefix sum is the sum of some `i` elements, and no choice of `i` elements beats the `i` largest. Sorting in descending order makes every prefix the largest possible sum of that length at the same time, so it maximises every prefix simultaneously, and therefore the count of positive ones.

In that order the prefix sums first rise (while the values are positive) and then only fall (once values are zero or negative). So the positive prefixes form a leading run: stop at the first prefix sum that is not positive.

The total can reach about 10^11, so C# keeps it in a `long`.

## Steps

1. Sort `nums` in descending order.
2. Add values one by one to a running total; while the total is positive, increase the score.
3. Stop at the first non-positive total and return the score.

## Complexity

- **Time:** O(n log n) for sorting.
- **Space:** O(n) for the sorted copy.
