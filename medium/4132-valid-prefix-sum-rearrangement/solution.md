# 4132. Valid Prefix Sum Rearrangement

**Difficulty:** Medium · **Tags:** Array, Greedy, Sorting, Prefix Sum · [Problem on LeetCode](https://leetcode.com/problems/valid-prefix-sum-rearrangement/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Reorder an array of positive integers so that no running total (prefix sum) equals `k`. Any such order is accepted; if none exists, return an empty array.

## Idea

All values are positive, so prefix sums strictly increase: in any order at most one prefix can equal `k`. Sort ascending and walk the prefix sums. If none equals `k`, the sorted array is already an answer. Otherwise the first prefix that hits `k` ends at some index `i`, and we only need to break that one hit:

- **`i` is the last index:** the total is `k`, and every order ends with that total. Impossible.
- **Some later value is larger than `a[i]`:** the largest value `a[n-1]` is then larger. Swap it into position `i`. Earlier prefixes are unchanged (below `k`), the prefix at `i` becomes `k - a[i] + a[n-1] > k`, and everything after it stays above `k`.
- **Everything from `i` on equals `v`:** if `a[0]` is also `v`, every value is `v` and `k` is a multiple of `v` that the running total must pass through. Impossible. Otherwise `a[0] < v`, and we move `a[0]` to the end. The prefixes are now below `k` until the `v` run starts, then `k - a[0]`, `k - a[0] + v`, `k - a[0] + 2v`, ... A value of that form equals `k` only if a multiple of `v` equals `a[0]`, which cannot happen since `0 < a[0] < v`. There are at least two copies of `v` here, so the run jumps from below `k` to above it, and the final total is not `k` because the full sum is larger than `k`.

These two impossible cases are the only ones: whenever the sum is not `k` and the values are not all equal, one of the fixes works.

## Steps

1. Sort a copy of `nums` ascending.
2. Accumulate the prefix sum; stop at the first index `i` where it equals `k`. If there is none, return the sorted array.
3. If `i == n - 1`, return `[]`.
4. If `a[n-1] != a[i]`, swap them and return the array.
5. If `a[0] == a[i]`, return `[]`.
6. Otherwise return `a[1..n-1]` followed by `a[0]`.

Sums reach `10^14`, so use a 64-bit total in C# (`long`); JavaScript doubles hold such integers exactly.

## Complexity

- **Time:** O(n log n) for the sort; the scan is O(n).
- **Space:** O(n) for the sorted copy that is returned.
