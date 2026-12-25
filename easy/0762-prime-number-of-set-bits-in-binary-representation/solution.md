# 762. Prime Number of Set Bits in Binary Representation

**Difficulty:** Easy · **Tags:** Math, Bit Manipulation, Primality Test · [Problem on LeetCode](https://leetcode.com/problems/prime-number-of-set-bits-in-binary-representation/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Count the integers in a range `[left, right]` whose binary form has a prime number of `1` bits.

## Idea

The right end is at most 10^6 < 2^20, so a number has at most 20 set bits. The only primes up to 20 are 2, 3, 5, 7, 11, 13, 17, 19. Put them in one integer as a bitmask (bit `p` set when `p` is prime, which is 665772); then "is the popcount prime?" is just `(mask >> popcount) & 1`. The range holds at most 10^4 + 1 numbers, so checking each one directly is fast.

## Steps

1. Precompute the mask with bits 2, 3, 5, 7, 11, 13, 17, 19 set.
2. For every `x` from `left` to `right`, count its set bits.
3. Add `(mask >> bits) & 1` to the answer.

## Complexity

- **Time:** O((right - left) * log right) with a bit loop, or O(right - left) with a hardware popcount.
- **Space:** O(1).
