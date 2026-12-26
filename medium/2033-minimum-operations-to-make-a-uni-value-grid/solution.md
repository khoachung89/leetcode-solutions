# 2033. Minimum Operations to Make a Uni-Value Grid

**Difficulty:** Medium · **Tags:** Array, Math, Sorting, Matrix · [Problem on LeetCode](https://leetcode.com/problems/minimum-operations-to-make-a-uni-value-grid/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Each operation adds or subtracts a fixed `x` to one cell. Find the fewest operations that make every cell of the grid equal, or `-1` if that is impossible.

## Idea

Adding or subtracting `x` never changes a value mod `x`, so if two cells have different remainders they can never meet: answer `-1`. Otherwise every target that works is reachable, and the cost to bring all values to `t` is `sum |v - t| / x`. The sum of absolute deviations is minimised at the **median**, which is itself one of the values (so it has the right remainder).

## Steps

1. Flatten the grid into a list and sort it.
2. If any value has a different remainder mod `x` than the first, return `-1`.
3. Take the median `m` (middle element of the sorted list).
4. Return `sum(|v - m|) / x`.

## Complexity

- **Time:** O(mn log(mn)) for sorting (quickselect would give O(mn) on average).
- **Space:** O(mn) for the flattened list.
