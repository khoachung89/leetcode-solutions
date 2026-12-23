# 410. Split Array Largest Sum

**Difficulty:** Hard · **Tags:** Array, Binary Search, Dynamic Programming, Greedy, Prefix Sum · [Problem on LeetCode](https://leetcode.com/problems/split-array-largest-sum/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Cut an array of non-negative integers into `k` non-empty contiguous pieces so that the largest piece sum is as small as possible, and return that smallest possible maximum.

## Idea

Turn the optimisation into a yes/no question: "can we cut the array so that every piece sums to at most `limit`?" Greedily extending the current piece until the next number would exceed `limit` uses the fewest pieces, so the check is one pass. The answer is monotone: if `limit` works, any larger limit works too (needing at most `k` pieces is enough, since a piece can always be split further while there are at least `k` numbers). So binary search the smallest working `limit` between `max(nums)` (a piece must hold the largest number) and `sum(nums)` (one piece).

## Steps

1. `lo = max(nums)`, `hi = sum(nums)`.
2. While `lo < hi`, take `mid`; count the pieces the greedy needs with limit `mid`.
3. If the count is at most `k`, set `hi = mid`; otherwise `lo = mid + 1`.
4. Return `lo`.

## Complexity

- **Time:** O(n log S) where `S` is the sum of the array.
- **Space:** O(1).
