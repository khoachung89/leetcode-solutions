# 775. Global and Local Inversions

**Difficulty:** Medium · **Tags:** Array, Math · [Problem on LeetCode](https://leetcode.com/problems/global-and-local-inversions/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

`nums` is a permutation of `0..n-1`. A global inversion is any pair `i < j` with `nums[i] > nums[j]`; a local inversion is such a pair with `j = i + 1`. Decide whether the two counts are equal.

## Idea

Every local inversion is also a global one, so the counts are equal exactly when no inversion spans two or more positions. In a permutation of `0..n-1`, that happens precisely when each value sits at most one place away from its own index, `|nums[i] - i| <= 1`.

Why: suppose `v = nums[i] >= i + 2`. There are `v` smaller values, but only `i + 1` positions other than `i` with index at most `i + 1`, so some smaller value lies at index `i + 2` or later: an inversion that is not local. The case `v <= i - 2` is symmetric (some larger value lies at index `i - 2` or earlier). Conversely, if every value is within one place of its index, any inversion must be two neighbours swapped, which is local.

## Steps

1. Walk the array.
2. If any `|nums[i] - i| > 1`, return false.
3. Otherwise return true.

## Complexity

- **Time:** O(n), one pass.
- **Space:** O(1).
