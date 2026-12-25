# 2448. Minimum Cost to Make Array Equal

**Difficulty:** Hard · **Tags:** Array, Binary Search, Greedy, Sorting, Prefix Sum · [Problem on LeetCode](https://leetcode.com/problems/minimum-cost-to-make-array-equal/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Each element may be raised or lowered by 1 any number of times, and changing element `i` once costs `cost[i]`. Return the smallest total cost to make all elements equal.

## Idea

For a target value `t`, the cost is `f(t) = sum(cost[i] * |nums[i] - t|)`. Each term is a V shape, so `f` is convex and piecewise linear, with corners only at the values of `nums`. Moving `t` one step to the right changes `f` by (weight on the left) minus (weight on the right). The slope turns from negative to non-negative as soon as the weight at or left of `t` reaches half of the total weight: that point is the **weighted median**, as if every `nums[i]` were repeated `cost[i]` times.

So sort the values (with their costs), walk until the running weight is at least half the total, take that value as the target, and add up the cost. A binary search on the convex function, or prefix sums over every candidate, also work but do more.

## Steps

1. Sort indexes by `nums`.
2. Let `total = sum(cost)`. Walk the sorted order, adding costs; at the first index where `2 * acc >= total`, the value there is the target.
3. Return `sum(|nums[i] - target| * cost[i])`, using 64-bit integers.

## Complexity

- **Time:** O(n log n) for the sort.
- **Space:** O(n) for the sorted indexes.
