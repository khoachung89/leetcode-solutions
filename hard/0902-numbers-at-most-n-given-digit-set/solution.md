# 902. Numbers At Most N Given Digit Set

**Difficulty:** Hard · **Tags:** Array, Math, String, Binary Search, Dynamic Programming · [Problem on LeetCode](https://leetcode.com/problems/numbers-at-most-n-given-digit-set/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Given a sorted set of distinct non-zero digits (each may be reused any number of times), count the positive integers that can be written with only those digits and are at most `n`.

## Idea

Split by length. With `k` allowed digits, every number shorter than `n` qualifies, and there are `k^len` of each length. For numbers with exactly as many digits as `n`, compare from the most significant digit, as in a digit DP: at position `i`, picking an allowed digit smaller than `n[i]` makes the number smaller no matter what follows, so the remaining `L - i - 1` places are free (`k^(L-i-1)` choices each). Picking a digit equal to `n[i]` keeps the tie and moves to the next position; if `n[i]` is not allowed, the tie cannot continue and we stop. If the tie survives every position, `n` itself counts.

## Steps

1. Let `s = str(n)`, `L = len(s)`, `k = len(digits)`.
2. Add `k^1 + k^2 + ... + k^(L-1)`.
3. For each position `i`: add `(number of digits < s[i]) * k^(L-i-1)`. If `s[i]` is not in `digits`, return the total.
4. After the loop, return total + 1.

## Complexity

- **Time:** O(L * k), where L <= 10 is the number of digits of n and k <= 9.
- **Space:** O(L) for the string of n.
