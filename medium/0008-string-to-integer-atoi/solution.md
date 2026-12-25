# 8. String to Integer (atoi)

**Difficulty:** Medium · **Tags:** String · [Problem on LeetCode](https://leetcode.com/problems/string-to-integer-atoi/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Turn the start of a string into a 32-bit signed integer the way C's `atoi` does: ignore leading spaces, accept one optional `+` or `-`, read digits until the first non-digit, and clamp the value into `[-2^31, 2^31 - 1]`. If no digits are read, the result is 0.

## Idea

This is a small state machine that runs left to right exactly once: spaces → sign → digits → stop. Nothing after the first non-digit matters, so we never need to look back. The only care needed is overflow: before doing `result * 10 + digit`, check whether it would pass `INT_MAX`. If so, the answer is already known (clamp to `INT_MAX` or `INT_MIN` depending on the sign) and we can stop.

## Steps

1. Skip `' '` characters (only spaces count as leading whitespace).
2. If the next character is `+` or `-`, record the sign and move on. Only one sign is allowed; `"+-12"` gives 0.
3. While the current character is a digit:
   - If `result > (INT_MAX - digit) / 10`, return `INT_MAX` for a positive sign or `INT_MIN` for a negative one.
   - Otherwise `result = result * 10 + digit`.
4. Return `sign * result`.

Clamping a negative number to `INT_MIN` with this check is correct: the magnitude `2^31` itself is only reached by passing `INT_MAX`, and every larger magnitude also clamps to `INT_MIN`. Leading zeros need no special handling, they just keep `result` at 0.

## Complexity

- **Time:** O(n), one pass over the string.
- **Space:** O(1).
