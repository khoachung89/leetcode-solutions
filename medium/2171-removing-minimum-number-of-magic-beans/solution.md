# 2171. Removing Minimum Number of Magic Beans

**Difficulty:** Medium · **Tags:** Array, Greedy, Sorting, Enumeration, Prefix Sum · [Problem on LeetCode](https://leetcode.com/problems/removing-minimum-number-of-magic-beans/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Take beans out of bags (never adding any) so that every bag that is not empty holds the same number of beans. Minimise the number of beans taken out.

## Idea

Minimising what we remove is the same as maximising what we keep. Suppose the common level is `L`. Bags with fewer than `L` beans must be emptied, and bags with at least `L` are trimmed to `L`, so we keep `L` times the number of bags with at least `L`. The best `L` is always one of the bag sizes (raising `L` to the next bag size keeps the same bags and keeps more). After sorting, choosing `L = beans[i]` keeps `beans[i] * (n - i)` beans. Try every `i` and take the maximum.

## Steps

1. Sort the bags ascending and compute the total.
2. For each index `i`, compute `beans[i] * (n - i)` and track the maximum `keep`.
3. Return `total - keep`.

Use 64-bit integers: the total and the products reach about 10^10.

## Complexity

- **Time:** O(n log n) for sorting.
- **Space:** O(n) for the sorted copy (O(1) extra if sorting in place).
