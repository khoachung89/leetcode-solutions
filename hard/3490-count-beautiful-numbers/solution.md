# 3490. Count Beautiful Numbers

**Difficulty:** Hard · **Tags:** Dynamic Programming · [Problem on LeetCode](https://leetcode.com/problems/count-beautiful-numbers/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Count the integers in `[l, r]` (with `r` below 10^9) whose product of digits is a multiple of their sum of digits.

## Idea

Classic digit DP: count `f(n)` = how many numbers in `[1, n]` qualify, and answer `f(r) - f(l - 1)`.

Build the number digit by digit from the most significant one, carrying

- the digit sum so far (at most 81),
- the digit product so far,
- whether we are still glued to `n`'s prefix (`tight`),
- whether a non-zero digit has been placed yet (`started`, so leading zeros do not turn the product into 0).

The product looks scary, but it can only be 0 or a number of the form 2^a · 3^b · 5^c · 7^d reachable with at most nine digits, which gives only a few thousand values. So once the number has started and is no longer tight, the state `(position, sum, product)` is small enough to memoise. At the end the number counts if `product % sum == 0` (a product of 0 always counts).

## Steps

1. `f(n)`: split `n` into digits and run the recursion from position 0 with sum 0, product 1, tight, not started.
2. At each position try digits `0 .. limit` (`limit` is `n`'s digit while tight, else 9). A zero before the start keeps the number unstarted.
3. When started and not tight, use the memoised `free(pos, sum, product)` function.
4. Return `f(r) - f(l - 1)`.

## Complexity

- **Time:** O(D · S · P · 10), where D = 10 digits, S ≤ 81 sums and P a few thousand products; in practice a fraction of a second.
- **Space:** the memo table of reachable `(pos, sum, product)` states.
