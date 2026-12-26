# 1128. Number of Equivalent Domino Pairs

**Difficulty:** Easy · **Tags:** Array, Hash Table, Counting · [Problem on LeetCode](https://leetcode.com/problems/number-of-equivalent-domino-pairs/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Two dominoes are the same if they show the same two numbers, possibly flipped. Count the pairs of positions `i < j` whose dominoes are the same.

## Idea

Flipping does not matter, so give every domino a canonical form: the smaller number first. Two dominoes are equivalent exactly when their canonical forms are equal. Because the numbers are 1..9, the form `(small, large)` fits in the two-digit key `small * 10 + large`, and an array of 100 counters is enough.

Counting pairs: when a domino arrives, it forms a new pair with each earlier domino of the same key, so add the current count before incrementing it. This adds up to `k * (k - 1) / 2` for a key seen `k` times, without a second pass.

## Steps

1. Keep `count[100]` and `pairs = 0`.
2. For each domino `(a, b)`, compute `key = min * 10 + max`.
3. Add `count[key]` to `pairs`, then increment `count[key]`.
4. Return `pairs`.

## Complexity

- **Time:** O(n), one pass.
- **Space:** O(1), a fixed table of 100 counters.
