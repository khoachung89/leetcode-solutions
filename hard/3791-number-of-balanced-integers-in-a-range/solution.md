# 3791. Number of Balanced Integers in a Range

**Difficulty:** Hard · **Tags:** Dynamic Programming · [Problem on LeetCode](https://leetcode.com/problems/number-of-balanced-integers-in-a-range/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked
Call an integer balanced when it has at least two digits and its digits in odd positions add up to the same total as its digits in even positions. Count the balanced integers between `low` and `high` (up to about 10^15).

## Idea
"Odd-position sum equals even-position sum" is the same as "the **alternating digit sum** is zero". Counting numbers up to a bound by a digit property is a classic **digit DP**: walk the digits of the bound from the left, keep whether we are still glued to the bound (`tight`), and carry the alternating sum so far.

Two details make it simpler:
- Pad every number with leading zeros to the bound's length. A zero adds nothing, and shifting all positions by one only flips the sign of the whole alternating sum, so "sum is zero" is unchanged. No "has the number started" flag is needed.
- One-digit numbers: `1..9` have a non-zero alternating sum and are never counted; only `0` is, so subtract 1. This handles the "at least two digits" rule.

Then the answer is `count(high) - count(low - 1)`.

## Steps
1. `count(x)`: if `x < 10` return 0. Otherwise run `go(pos, diff, tight)` over the digits of `x`, adding `+d` at even indexes and `-d` at odd ones; at the end count states with `diff == 0`. Memoise the non-tight states. Subtract 1 for the number 0.
2. Return `count(high) - count(low - 1)`.

## Complexity
- **Time:** O(L * 9L * 10) with `L <= 16` digits, a few tens of thousands of steps.
- **Space:** O(L * 9L) for the memo.
