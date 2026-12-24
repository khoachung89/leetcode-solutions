# 3348. Smallest Divisible Digit Product II

**Difficulty:** Hard · **Tags:** Math, String, Backtracking, Greedy, Number Theory · [Problem on LeetCode](https://leetcode.com/problems/smallest-divisible-digit-product-ii/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Given a huge number as a string and a target `t` (up to 10^14), return the smallest number that is at least `num`, contains no zero digit, and whose digit product is a multiple of `t`. Return `"-1"` if there is none.

## Idea

- Digits only contribute the primes 2, 3, 5 and 7. If `t` has another prime factor, the answer is `"-1"`; otherwise an answer always exists.
- For a required product `r`, the shortest and smallest block of digits is found greedily: divide by 9, 8, ..., 2 as often as possible, then sort ascending. A suffix of length `L` that must supply `r` is this block padded with leading 1s, as long as the block fits.
- Walking the prefix of `num`, track `need[i] = t / gcd(t, product of num[0..i))` as a plain integer (`need[i+1] = need[i] / gcd(need[i], digit)`). A prefix cannot extend past the first 0.
- The answer shares as long a prefix with `num` as possible. So try positions `i` from right to left (starting at the first zero, or the last digit): keep `num[0..i)`, raise digit `i` to some `d > num[i]`, and check whether the remaining `n - i - 1` positions can supply `need[i] / gcd(need[i], d)`. The first success is the answer. Because at most about 20 digits are ever needed, only the last few positions can fail, so this is fast.
- If no `n`-digit answer exists, the answer has `max(n + 1, len(block for t))` digits: 1s followed by the block for `t`.

## Steps

1. Return `"-1"` if `t` has a prime factor above 7.
2. Compute `need[]` along `num` up to the first zero. If `num` has no zero and `need[n] = 1`, return `num`.
3. For `i` from `min(zero, n - 1)` down to 0, and `d` from `num[i] + 1` to 9: if the block for `need[i] / gcd(need[i], d)` fits into `n - i - 1` digits, return prefix + `d` + 1s + block.
4. Otherwise return the 1s-padded block for `t` with length `max(n + 1, block length)`.

## Complexity

- **Time:** O(n log t): the prefix scan is linear, and only O(log t) positions near the end can fail the fit test.
- **Space:** O(n) for `need` and the result.
