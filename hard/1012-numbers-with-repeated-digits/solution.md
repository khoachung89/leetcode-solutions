# 1012. Numbers With Repeated Digits

**Difficulty:** Hard · **Tags:** Math, Dynamic Programming · [Problem on LeetCode](https://leetcode.com/problems/numbers-with-repeated-digits/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Count how many integers from 1 to `n` have at least one digit that appears more than once.

## Idea

Counting the complement is easier: numbers whose digits are all different. Count those below `n + 1` with standard digit counting, then subtract from `n`.

- Numbers with fewer digits than `n + 1` (length `k`): 9 choices for the first digit (no zero) and `9 * 8 * ...` for the other `k - 1` positions, i.e. `9 * P(9, k - 1)`.
- Numbers with the same length: walk the digits of `n + 1` from the left. At position `i`, for every digit `x` smaller than the current digit (not zero at position 0) that the prefix has not used, the remaining `len - i - 1` positions can be any distinct digits from the `10 - (i + 1)` unused ones: `P(9 - i, len - i - 1)`. If the current digit already appears in the prefix, every longer match repeats a digit, so stop.

Using `n + 1` as the bound turns "at most `n`" into "strictly less than", which is what the prefix walk counts.

## Steps

1. Let `digits` be the decimal digits of `n + 1` and `L` their count.
2. Add `9 * P(9, k - 1)` for every length `k` from 1 to `L - 1`.
3. Walk position `i` with a set of digits used by the prefix. For each smaller unused digit `x` (from 1 at position 0), add `P(9 - i, L - i - 1)`.
4. If `digits[i]` is already used, stop; otherwise mark it and continue.
5. Return `n` minus the count.

`P(m, k) = m * (m - 1) * ... * (m - k + 1)` counts ordered choices of `k` distinct digits from `m`.

## Complexity

- **Time:** O(log n * 10), a constant number of digits with up to 10 candidates each.
- **Space:** O(1).
