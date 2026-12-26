# 923. 3Sum With Multiplicity

**Difficulty:** Medium · **Tags:** Array, Hash Table, Two Pointers, Sorting, Counting · [Problem on LeetCode](https://leetcode.com/problems/3sum-with-multiplicity/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Count index triples `i < j < k` whose three values add up to a target, modulo 1e9+7. The array can be long, but every value is small (0 to 100).

## Idea

The values are few, the indices are many. So count how often each value occurs and enumerate **value** triples `x <= y <= z` with `x + y + z = target` (`z` is determined by `x` and `y`). Each value triple stands for many index triples, counted with combinations:

- `x < y < z`: `c[x] * c[y] * c[z]`
- `x == y < z`: `C(c[x], 2) * c[z]`
- `x < y == z`: `c[x] * C(c[y], 2)`
- `x == y == z`: `C(c[x], 3)`

Requiring `x <= y <= z` is what turns "pick three different indices" into "pick a multiset of values", so no triple is counted twice.

## Steps

1. Count occurrences of each value 0..100.
2. For `x` in 0..100 and `y` from `x` upward, set `z = target - x - y`; stop when `z < y`, skip if `z > 100` or a count is zero.
3. Add the matching combination formula; reduce modulo 1e9+7.

## Complexity

- **Time:** O(n + V²) with V = 101.
- **Space:** O(V).
