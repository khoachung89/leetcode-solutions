# 2949. Count Beautiful Substrings II

**Difficulty:** Hard · **Tags:** Hash Table, Math, String, Number Theory, Prefix Sum · [Problem on LeetCode](https://leetcode.com/problems/count-beautiful-substrings-ii/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Same as 2947 (count substrings with equal vowels and consonants whose product is divisible by `k`), but the string is long, so a quadratic scan is too slow.

## Idea

With `v` vowels and `v` consonants the condition is `v^2 ≡ 0 (mod k)`. Let `d` be the smallest positive number with `d^2` divisible by `k`; then `v^2` is divisible by `k` exactly when `v` is a multiple of `d` (each prime of `k` needs half its exponent, rounded up, in `v`). So a substring is beautiful when its vowel-minus-consonant balance is 0 and its length `2v` is a multiple of `2d`.

Both conditions are about prefixes: substring `(i, j]` qualifies when the prefix balances at `i` and `j` are equal and `i ≡ j (mod 2d)`. Count pairs of prefixes with the same `(balance, index mod 2d)` key using a hash map.

## Steps

1. Find `d`, the smallest positive integer with `d * d % k == 0` (at most `k` tries).
2. Walk the string keeping the balance (+1 vowel, -1 consonant); the empty prefix has key `(0, 0)`.
3. At prefix length `i`, the key is `(balance, i mod 2d)`; add the number of earlier prefixes with that key, then record it.

## Complexity

- **Time:** O(n + k): one pass plus the search for `d`.
- **Space:** O(n) for the hash map.
