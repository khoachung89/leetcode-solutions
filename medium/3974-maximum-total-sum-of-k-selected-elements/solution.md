# 3974. Maximum Total Sum of K Selected Elements

**Difficulty:** Medium · **Tags:** Array, Greedy, Sorting · [Problem on LeetCode](https://leetcode.com/problems/maximum-total-sum-of-k-selected-elements/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Choose exactly `k` positive numbers and an order to handle them. A counter starts at `mul` and drops by one after each handled number; each number contributes either itself or itself times the current counter. Maximise the total.

## Idea

Since every number is positive, the better of "keep it" and "multiply it by c" is `x · max(1, c)`. The `j`-th handled number (0-based) therefore gets weight `w_j = max(1, mul - j)`, and these weights do not depend on which numbers we pick. The total is `Σ x_j · w_j` with weights in non-increasing order, so by the rearrangement inequality the best is to take the `k` largest numbers and handle them from largest to smallest.

## Steps

1. Sort `nums` in decreasing order.
2. Return `Σ_{j<k} nums[j] · max(1, mul - j)` in 64-bit arithmetic.

## Complexity

- **Time:** O(n log n) for sorting.
- **Space:** O(n) for the sorted copy.
