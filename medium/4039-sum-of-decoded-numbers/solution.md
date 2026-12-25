# 4039. Sum of Decoded Numbers

**Difficulty:** Medium · **Tags:** Array, Math, Simulation · [Problem on LeetCode](https://leetcode.com/problems/sum-of-decoded-numbers/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked
Each number hides a base `x` and exponent `y`: its last digit says how many leading digits of the rest form `x`, the remaining digits form `y`. Sum all `x^y` modulo `10^9 + 7`.

## Idea
Decode with string slicing, then use fast modular exponentiation (`y` can be close to `10^9`). The inputs are below `10^15`, so they fit in a 64-bit integer and even in a JavaScript double; JavaScript uses `BigInt` for the modular products.

## Steps
1. `width = v % 10`, `digits = str(v // 10)`.
2. `x = int(digits[:width])`, `y = int(digits[width:])`.
3. Add `pow(x, y, MOD)` to the total.

## Complexity
- **Time:** O(n · log y).
- **Space:** O(1) besides the digit strings.
