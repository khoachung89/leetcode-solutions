# 3644. Maximum K to Sort a Permutation

**Difficulty:** Medium · **Tags:** Array, Bit Manipulation · [Problem on LeetCode](https://leetcode.com/problems/maximum-k-to-sort-a-permutation/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

A permutation of `0..n-1` may be sorted by swapping two values whose bitwise AND equals `k`. Find the largest `k` that allows sorting it (0 if it is already sorted).

## Idea

Every value that is out of place must take part in at least one swap, and a swap with AND equal to `k` means both values contain all bits of `k`. So `k` must be a submask of every misplaced value, hence of their AND `K`. Conversely `K` itself works: the value `K` exists in the permutation (it is no larger than any misplaced value, so it is below `n`), and its AND with every misplaced value is exactly `K`. So `K` can act as a helper that swaps with anyone out of place, and the classic "sort with one helper element" cycle trick fixes every cycle. Therefore the answer is the AND of all misplaced values.

## Steps

1. Start with `k` having all bits set.
2. For every index with `nums[i] != i`, do `k &= nums[i]`.
3. If nothing was misplaced return 0, otherwise return `k`.

## Complexity

- **Time:** O(n).
- **Space:** O(1).
