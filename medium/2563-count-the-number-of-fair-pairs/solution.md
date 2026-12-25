# 2563. Count the Number of Fair Pairs

**Difficulty:** Medium · **Tags:** Array, Two Pointers, Binary Search, Sorting · [Problem on LeetCode](https://leetcode.com/problems/count-the-number-of-fair-pairs/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Count the index pairs `i < j` whose element sum falls inside a closed range `[lower, upper]`.

## Idea

Only the multiset of values matters for the count (a pair of positions is a pair of values), so we may sort. Then split the range condition into two one-sided counts:

`pairs in [lower, upper] = pairs with sum <= upper - pairs with sum <= lower - 1`.

Counting pairs with sum at most `X` in a sorted array is a two-pointer sweep: with `i` at the left and `j` at the right, if `a[i] + a[j] <= X`, then `a[i]` also works with every index between them, so add `j - i` and move `i`; otherwise `a[j]` is too big for every remaining left partner, so move `j`.

## Steps

1. Sort a copy of the array.
2. Write `atMost(X)` with the two-pointer sweep above.
3. Return `atMost(upper) - atMost(lower - 1)`.

Sums reach `2 * 10^9` and counts reach about `5 * 10^9`, so C# uses 64-bit arithmetic.

## Complexity

- **Time:** O(n log n) for sorting, plus O(n) per sweep.
- **Space:** O(n) for the sorted copy (O(1) extra if sorting in place).
