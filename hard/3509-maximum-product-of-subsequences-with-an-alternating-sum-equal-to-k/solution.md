# 3509. Maximum Product of Subsequences With an Alternating Sum Equal to K

**Difficulty:** Hard · **Tags:** Array, Hash Table, Dynamic Programming · [Problem on LeetCode](https://leetcode.com/problems/maximum-product-of-subsequences-with-an-alternating-sum-equal-to-k/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Pick a non-empty subsequence whose alternating sum (first element added, second subtracted, and so on) equals `k` and whose product does not exceed `limit`. Return the largest such product, or -1. There are at most 150 numbers, each between 0 and 12, and `limit` is at most 5000.

## Idea

A subsequence is described, for the future, by just three things: its alternating sum so far, whether its length is odd or even (which decides the sign of the next element), and its product. Collect the set of reachable triples while scanning the array: each new number either starts a fresh subsequence or extends every existing state.

The product needs care. Values above `limit` can never be the answer, but they must not be thrown away, because a later 0 turns any product into 0, and 0 may be a valid answer. So all products above `limit` collapse into one value `limit + 1`. Since numbers are at most 12, the products that stay at or below 5000 are few (numbers built from the primes 2, 3, 5, 7, 11), and the sums are bounded by the total of the array, so the state set stays manageable. If `|k|` exceeds the array total, no subsequence can reach it.

## Steps

1. Return -1 when `|k|` exceeds the sum of the array.
2. Keep a set of states `(sum, parity, capped product)` packed into one integer.
3. For each number, add the state of a new one-element subsequence and the extension of every existing state (sign by parity, product capped at `limit + 1`).
4. At the end take the largest product `<= limit` among states with sum `k`.

## Complexity

- **Time:** O(n * S) where `S` is the number of distinct states (sums times parities times reachable capped products).
- **Space:** O(S).
