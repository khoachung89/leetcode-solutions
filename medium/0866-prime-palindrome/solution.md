# 866. Prime Palindrome

**Difficulty:** Medium · **Tags:** Math, Number Theory, Primality Test · [Problem on LeetCode](https://leetcode.com/problems/prime-palindrome/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Return the smallest number that is at least `n`, is prime, and reads the same forwards and backwards.

## Idea

Counting upward from `n` and testing each number is too slow when the answer is far away: there is no prime palindrome with 8 digits, so for `n` just above 10^7 the next answer is above 10^8.

Two observations shrink the search drastically:

1. **Generate palindromes, do not test for them.** A palindrome is fixed by its first half. Taking a "root" `1, 2, 3, ...` and appending its reverse without the last digit (`123 -> 12321`) produces every odd-length palindrome, in increasing order. Only about 10^4 roots are needed to pass 2 * 10^8.
2. **Even-length palindromes are multiples of 11.** The alternating digit sum of an even-length palindrome is 0, which is the divisibility test for 11. So the only even-length prime palindrome is 11 itself; handle it as a special case for `8 <= n <= 11` and only generate odd lengths.

Each candidate is then tested by trial division up to its square root.

## Steps

1. If `8 <= n <= 11`, return 11.
2. For `root = 1, 2, 3, ...`: build `p = root followed by reverse(root without its last digit)`.
3. If `p >= n` and `p` is prime, return `p`.

## Complexity

- **Time:** about 10^4 candidates, each tested in O(sqrt(p)) (≈ 1.4 * 10^4 steps), in practice far fewer because most candidates fail fast.
- **Space:** O(1) besides the digits of the current candidate.
