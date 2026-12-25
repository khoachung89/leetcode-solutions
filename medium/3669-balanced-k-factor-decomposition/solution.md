# 3669. Balanced K-Factor Decomposition

**Difficulty:** Medium · **Tags:** Math, Backtracking, Number Theory · [Problem on LeetCode](https://leetcode.com/problems/balanced-k-factor-decomposition/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Write `n` as a product of exactly `k` positive integers so that the largest minus the smallest factor is as small as possible. Return one such list (any optimal list is accepted).

## Idea

`k` is at most 5 and `n` at most 1e5, so we can enumerate all factorizations. Generating the factors in non-decreasing order avoids repeats and gives strong pruning: when `parts` factors remain and the next one is at least `f`, the remaining product is at least `f^parts`, so we stop as soon as `f^parts > rem`. The last factor is whatever is left, as long as it is not smaller than the previous one. Each complete list has its difference `last - first`; keep the best.

## Steps

1. Recurse with `(rem, parts, low)`: the product still to split, how many factors remain, and the smallest allowed next factor.
2. With one part left, accept `rem` if `rem >= low` and update the best list when `rem - first` is smaller.
3. Otherwise try each divisor `f >= low` of `rem` with `f^parts <= rem` and recurse on `(rem / f, parts - 1, f)`.
4. Return the best list.

## Complexity

- **Time:** small: the number of non-decreasing factorizations of `n` into `k` parts times the divisor scan, well under a million steps for these limits.
- **Space:** O(k) recursion depth.
