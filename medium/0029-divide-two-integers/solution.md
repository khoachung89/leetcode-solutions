# 29. Divide Two Integers

**Difficulty:** Medium · **Tags:** Math, Bit Manipulation · [Problem on LeetCode](https://leetcode.com/problems/divide-two-integers/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Compute the integer quotient of two 32-bit signed integers, rounded toward zero, without using multiplication, division or modulo. A result that does not fit in a signed 32-bit integer is clamped (in practice only `-2^31 / -1`).

## Idea

Subtracting the divisor one copy at a time is far too slow (`2^31 / 1` would take two billion steps). Instead, subtract the **largest doubled copy** of the divisor that still fits: `b, 2b, 4b, 8b, …` Doubling is just adding a number to itself, so no multiplication is needed. Each round removes at least half of what is left, so only O(log n) rounds are needed, each with O(log n) doublings.

The overflow trap: in 32 bits, `-2^31` has no positive twin. So rather than converting both numbers to positive, convert both to **negative** and do all the work there; every intermediate value then stays in range. The quotient is accumulated as a negative number too, and its sign is fixed at the end.

## Steps

1. If `dividend == -2^31` and `divisor == -1`, return `2^31 - 1` (the only overflow).
2. Remember whether the result is negative (signs differ).
3. Let `a = -|dividend|`, `b = -|divisor|` (both ≤ 0), `q = 0`.
4. While `a <= b` (|a| is at least |b|):
   - Start with `d = b`, `m = -1`.
   - While `d` can be doubled without overflowing (`d >= -2^30`) and `d + d >= a`, double both `d` and `m`.
   - Do `a -= d` and `q += m`.
5. Return `q` if the result is negative, else `-q`.

## Complexity

- **Time:** O(log² n) in the value of the dividend, at most about 31 × 31 additions.
- **Space:** O(1).
