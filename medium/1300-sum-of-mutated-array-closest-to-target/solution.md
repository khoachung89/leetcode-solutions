# 1300. Sum of Mutated Array Closest to Target

**Difficulty:** Medium · **Tags:** Array, Binary Search, Sorting · [Problem on LeetCode](https://leetcode.com/problems/sum-of-mutated-array-closest-to-target/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Choose an integer cap `v`; every element larger than `v` is lowered to `v`. Find the `v` that makes the resulting sum as close as possible to `target`, preferring the smaller `v` on a tie.

## Idea

The capped sum `S(v)` never decreases as `v` grows, so binary search on `v` works. Sorting gives a direct formula instead.

Sort the array. If the cap lies between `a[i-1]` and `a[i]`, the first `i` elements keep their values and the other `n - i` become `v`, so `S(v) = prefix(i) + (n - i)·v`. Scanning `i` from left to right while subtracting each kept element from `target` gives `remaining = target - prefix(i)`. The first `i` where `a[i]·(n - i) >= remaining` is the segment that contains the ideal real cap `remaining / (n - i)`. The best integer cap is that quotient rounded down or up, whichever is closer (down on a tie). Rounding stays inside the segment because the earlier check failed for `i - 1`, which means `remaining > a[i-1]·(n - i)`.

If no segment qualifies, even the untouched array sums below `target`; any cap at least `max(arr)` gives that sum, and the smallest such is `max(arr)`.

## Steps

1. Sort the array; set `remaining = target`.
2. For each `i`: let `cnt = n - i`. If `a[i]·cnt >= remaining`, compute `v = remaining // cnt`; if `(v + 1)·cnt` is strictly closer to `remaining` than `v·cnt`, use `v + 1`. Return `v`.
3. Otherwise subtract `a[i]` from `remaining` and continue.
4. If the loop finishes, return the largest element.

## Complexity

- **Time:** O(n log n) for sorting; the scan is O(n).
- **Space:** O(n) for the sorted copy (O(1) extra if sorting in place).
