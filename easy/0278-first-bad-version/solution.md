# 278. First Bad Version

**Difficulty:** Easy · **Tags:** Binary Search, Interactive · [Problem on LeetCode](https://leetcode.com/problems/first-bad-version/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Versions `1..n` were released in order, and from some version on every release is bad. Using a provided yes/no check `isBadVersion(v)`, find the first bad version with as few checks as possible.

## Idea

Read the versions as a row of answers to `isBadVersion`: `good, good, ..., good, bad, bad, ..., bad`. The answer only flips once, from false to true, so we are looking for the boundary of a **monotone predicate**. That is exactly what binary search finds in O(log n) checks.

Keep a range `[lo, hi]` that always contains the first bad version (initially `[1, n]`, since version `n` is bad):

- if `mid` is bad, the first bad version is `mid` or earlier: `hi = mid` (keep `mid`!);
- if `mid` is good, it is later: `lo = mid + 1`.

When `lo == hi` the range holds one version, the answer. Two details matter:

- compute `mid = lo + (hi - lo) / 2`; `lo + hi` can overflow 32-bit integers when `n` is near 2^31 - 1;
- with `hi = mid`, `mid` must round down, or the loop could stop shrinking.

How each language gets `isBadVersion` follows LeetCode: a module global in Python, a factory `solution(isBadVersion)` in JavaScript/TypeScript, and the base class `VersionControl` in C#. The harness supplies it from the input `[n, bad]` and fails a case that calls it more than `2 * bits(n) + 2` times.

## Steps

1. `lo = 1`, `hi = n`.
2. While `lo < hi`: `mid = lo + (hi - lo) / 2`; if `isBadVersion(mid)` set `hi = mid`, else `lo = mid + 1`.
3. Return `lo`.

## Complexity

- **Time:** O(log n) calls to `isBadVersion`.
- **Space:** O(1).
