# 479. Largest Palindrome Product

**Difficulty:** Hard · **Tags:** Math, Enumeration · [Problem on LeetCode](https://leetcode.com/problems/largest-palindrome-product/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Among all products of two `n`-digit numbers (1 ≤ n ≤ 8), find the largest one that reads the same forwards and backwards, and return it modulo 1337.

## Idea

Trying all pairs is hopeless for n = 8 (about 10^16 pairs). Instead, enumerate the **palindromes** from the largest down and stop at the first one that factors into two n-digit numbers. For n ≥ 2 the answer has 2n digits, so a palindrome is fixed by its left half: with `B = 10^n`, take `left = B - z` for `z = 1, 2, ...` and `right = reverse(left)`; the palindrome is `P = left · B + right`.

Testing whether `P` has an n-digit divisor by trial division is still slow. Write the two factors as `B - x` and `B - y` with `x, y ≥ 1`. Then

`(B - x)(B - y) = B² - (x + y)·B + x·y`, while `P = B² - z·B + right`.

Comparing both forms gives `x + y = z + k` and `x · y = right + k·B` for some integer `k ≥ 0` (the carry from `x·y` into the upper half). For a fixed `k`, `x` and `y` are the roots of `u² - (z + k)u + (right + k·B) = 0`, which are integers exactly when the discriminant `(z + k)² - 4(right + k·B)` is a perfect square. The discriminant decreases as `k` grows (each step adds less than `4B` to the square and subtracts `4B`), so we only try `k` until it turns negative, which is a handful of steps. The answer is found after about 10^4 palindromes for n = 8, so the whole search is instant.

## Steps

1. If `n == 1` return 9.
2. For `z = 1, 2, ...`: `left = B - z`, `right = reverse(left)`.
3. For `k = 0, 1, ...` while `disc = (z + k)² - 4(right + k·B) >= 0`: if `disc` is a perfect square `r²`, set `x = (z + k - r)/2`, `y = (z + k + r)/2`; if `x ≥ 1` and `B - y` still has n digits, return `(left · B + right) mod 1337`.
4. Compute the modulus as `(left mod 1337 · (B mod 1337) + right) mod 1337` so no 16-digit number is needed.

## Complexity

- **Time:** O(Z · (n + K)), where Z is the number of palindromes tried (about 10^4 for n = 8) and K the few values of k per palindrome.
- **Space:** O(1).
