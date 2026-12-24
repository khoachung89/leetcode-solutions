# 1363. Largest Multiple of Three

**Difficulty:** Hard · **Tags:** Array, Math, Dynamic Programming, Greedy, Sorting · [Problem on LeetCode](https://leetcode.com/problems/largest-multiple-of-three/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Pick some of the given digits (each at most once) and arrange them into the largest possible number divisible by 3. Return it as a string without extra leading zeros, or an empty string if no digit can be used.

## Idea

A number is divisible by 3 exactly when its digit sum is. Once a set of digits is chosen, the largest arrangement is simply the digits in descending order. So the question is which digits to throw away, and we want to throw away as few (and as small) as possible.

Let `r` be the sum of all digits mod 3:

- `r = 0`: keep everything.
- `r = 1`: drop the smallest digit with remainder 1 (1, 4 or 7). If none exists, drop the two smallest digits with remainder 2 (2, 5 or 8).
- `r = 2`: symmetric: drop one digit with remainder 2, otherwise two with remainder 1.

Dropping one digit always beats dropping two, because the result keeps more digits. When we must drop two, there are always enough: the remainders of the digits add up to `r` mod 3, so if no digit of remainder `r` exists, at least two of remainder `3 - r` do.

Digits are 0-9, so a count array replaces sorting. Finally, if the largest digit kept is 0, the whole number is 0, so return `"0"`.

## Steps

1. Count each digit and compute `r = sum % 3`.
2. If `r != 0`, try to remove one digit of remainder `r` (smallest first); if impossible, remove two digits of remainder `3 - r` (smallest first).
3. Build the string from 9 down to 0 using the counts.
4. If it is empty return `""`; if it starts with `0` return `"0"`; otherwise return it.

## Complexity

- **Time:** O(n) for counting and building the answer.
- **Space:** O(1) besides the output string.
