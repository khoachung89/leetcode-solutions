# 600. Non-negative Integers without Consecutive Ones

**Difficulty:** Hard · **Tags:** Dynamic Programming · [Problem on LeetCode](https://leetcode.com/problems/non-negative-integers-without-consecutive-ones/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Count the integers from 0 to `n` (inclusive) whose binary form never has two 1 bits next to each other.

## Idea

Checking every number is far too slow for `n` near 10^9. Two facts make it fast:

1. **Free blocks are Fibonacci.** The number of `k`-bit strings with no `11` is `f(k) = f(k-1) + f(k-2)` (start with 0 and the rest is any valid `(k-1)`-string, or start with `10` and the rest is any valid `(k-2)`-string), with `f(0) = 1`, `f(1) = 2`.
2. **Digit DP: walk the bits of `n` from the top.** Each number below `n` agrees with `n` on some top bits and then has 0 where `n` has 1; after that point its lower `k` bits are free. So at every set bit `k` of `n`, add `f(k)` for the numbers that put 0 there. If this bit and the previous one are both set, every number that keeps following `n` would contain `11`, so stop: everything has been counted. If the walk ends normally, `n` itself is valid, so add 1.

## Steps

1. Precompute `f[0..31]` with `f[0] = 1`, `f[1] = 2`.
2. Walk `k` from 30 down to 0, remembering whether the previous bit of `n` was 1.
3. At a set bit: `count += f[k]`; if the previous bit was also set, return `count`.
4. After the loop, return `count + 1`.

## Complexity

- **Time:** O(log n), one step per bit.
- **Space:** O(log n) for the table (constant 32 entries).
