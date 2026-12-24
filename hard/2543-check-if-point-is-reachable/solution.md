# 2543. Check if Point Is Reachable

**Difficulty:** Hard · **Tags:** Math, Number Theory, Euclidean Algorithm, Greatest Common Divisor · [Problem on LeetCode](https://leetcode.com/problems/check-if-point-is-reachable/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

You start at the point `(1, 1)` of an infinite grid. From `(x, y)` you may go to `(x, y - x)`, `(x - y, y)`, `(2x, y)` or `(x, 2y)`. Decide whether the point `(targetX, targetY)` can be reached.

## Idea

Look at what each move does to `gcd(x, y)`:

- the subtraction moves are Euclid's steps and keep the gcd unchanged;
- doubling one coordinate can only multiply the gcd by 1 or 2.

Starting from `gcd(1, 1) = 1`, the gcd can therefore only ever be a power of two, so a target whose gcd has an odd factor is unreachable.

Conversely, every target with a power-of-two gcd is reachable. Work backwards (the moves reversed are halving an even coordinate and adding one coordinate to the other): halve even coordinates while possible; if both are odd and different, replace the larger by their sum, which is even and halves to `(larger + smaller) / 2 < larger`. The coordinates shrink until they are equal, and an equal odd pair whose gcd is a power of two must be `(1, 1)`.

## Steps

1. Compute `g = gcd(targetX, targetY)` with Euclid's algorithm.
2. Return whether `g` is a power of two, i.e. `g & (g - 1) == 0`.

## Complexity

- **Time:** O(log(min(targetX, targetY))) for the gcd.
- **Space:** O(1).
