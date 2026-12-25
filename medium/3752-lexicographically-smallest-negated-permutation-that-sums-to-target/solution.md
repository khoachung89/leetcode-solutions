# 3752. Lexicographically Smallest Negated Permutation that Sums to Target

**Difficulty:** Medium · **Tags:** Array, Math, Two Pointers, Greedy, Sorting · [Problem on LeetCode](https://leetcode.com/problems/lexicographically-smallest-negated-permutation-that-sums-to-target/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Use each of the numbers 1..n exactly once, each either as itself or negated, so that the values add up to `target`. Among all such arrays return the lexicographically smallest one, or an empty array when no sign choice reaches `target`.

## Idea

The order of the values is ours to choose, so the best array for a fixed set of signs is simply that set sorted. Everything comes down to choosing which numbers to negate.

If the negated set is `N` and `S = n(n+1)/2`, the sum is `S - 2 * sum(N)`. So `sum(N)` must equal `(S - target) / 2`, which needs `S - target` to be even and between `0` and `2S`.

A sorted array starts with the most negative value, so we want the largest possible number in `N`, then the next largest, and so on. Any amount from 0 to `v(v+1)/2` can be made from `{1..v}`, so walking `v` from `n` down and taking `v` whenever it still fits the remaining amount always succeeds and makes every next element as small as it can be.

## Steps

1. Compute `S = n(n+1)/2` and `diff = S - target`. If `diff` is negative, larger than `2S` or odd, return `[]`.
2. Let `rem = diff / 2`. For `v = n` down to `1`, while `rem > 0`: if `v <= rem`, negate `v` (append `-v`) and subtract it from `rem`.
3. Append the numbers that were not negated in increasing order and return the array.

## Complexity

- **Time:** O(n)
- **Space:** O(n) for the answer
