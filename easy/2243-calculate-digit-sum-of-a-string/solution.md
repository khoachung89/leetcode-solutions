# 2243. Calculate Digit Sum of a String

**Difficulty:** Easy · **Tags:** String, Simulation · [Problem on LeetCode](https://leetcode.com/problems/calculate-digit-sum-of-a-string/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

A string of digits is repeatedly shrunk: cut it into consecutive blocks of `k` characters (the last block may be shorter), replace every block by the decimal form of its digit sum, and glue the results together. Stop once the string has at most `k` characters and return it.

## Idea

Just do what the process says. A block of `k` digits sums to at most `9k`, a number with at most about `log10(9k) + 1` digits, so for `k >= 3` every round makes the string much shorter. For `k = 2` a block like `"99"` becomes `"18"` (same length), but such a result sums to a single digit next time, so the string still shrinks within a couple of rounds. The last block may be shorter than `k`; it is summed the same way.

## Steps

1. While `len(s) > k`:
   1. Walk `s` in steps of `k`.
   2. Sum the digits of each block and append the sum's decimal string to a new string.
   3. Replace `s` with the new string.
2. Return `s`.

## Complexity

- **Time:** O(n) for the first round; later rounds work on strings that shrink geometrically, so the total stays O(n) in practice (n is at most 100 on LeetCode).
- **Space:** O(n) for the new string built in a round.
