# 2999. Count the Number of Powerful Integers

**Difficulty:** Hard · **Tags:** Math, String, Dynamic Programming · [Problem on LeetCode](https://leetcode.com/problems/count-the-number-of-powerful-integers/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Count integers in `[start, finish]` that end with the digit string `s` and whose every digit is at most `limit`.

## Idea

Count with a helper `count(x)` = how many valid numbers lie in `[0, x]`, and answer `count(finish) - count(start - 1)`. A valid number is a free prefix followed by `s`. Since `s`'s digits already respect `limit`, only the prefix matters: when `x` has `p = len(x) - len(s)` prefix digits, the prefix is any `p`-digit string (leading zeros allowed, which covers shorter numbers) over `0..limit`, and the whole number must not exceed `x`.

Walk `x`'s prefix digits from the left, like a digit DP without the table:

- at position `i` with digit `d ≤ limit`, choosing any of the `d` smaller digits leaves the remaining `p - 1 - i` positions free: add `d · (limit + 1)^(p-1-i)`, then keep following `x`;
- if `d > limit`, every allowed digit here is smaller than `d` and we cannot follow `x` any further: add `(limit + 1)^(p - i)` and stop;
- if we follow `x`'s entire prefix, the number is valid only if `x`'s last `len(s)` digits are at least `s`.

## Steps

1. Write `x` in decimal; if it is shorter than `s`, return 0.
2. Scan the prefix digits as above, adding counts and stopping early on a digit above `limit`.
3. If the whole prefix was followed, add 1 when `x`'s tail ≥ `s` (same-length strings compare like numbers).
4. Return `count(finish) - count(start - 1)`.

## Complexity

- **Time:** O(log finish), one pass over the digits.
- **Space:** O(log finish) for the digit string.
