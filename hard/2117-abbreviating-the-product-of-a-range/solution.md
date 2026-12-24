# 2117. Abbreviating the Product of a Range

**Difficulty:** Hard · **Tags:** Math, Number Theory · [Problem on LeetCode](https://leetcode.com/problems/abbreviating-the-product-of-a-range/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Multiply all integers from `left` to `right`, strip the trailing zeros and write the result as `<digits>e<zeros>`. If more than ten digits remain, only the first five and last five are shown, joined by `...`.

## Idea

The product can have tens of thousands of digits, so we never build it. Three separate pieces of information are enough:

- **Trailing zeros.** Each zero is a factor `10 = 2 · 5`, so their count is `min(#2s, #5s)` over the factor lists of all numbers in the range.
- **Last five non-zero-tail digits.** Remove exactly that many 2s and 5s from the numbers (greedily, from whichever numbers have them) and multiply the leftovers modulo `10^5`. With all tens gone, this is the tail of the stripped number.
- **First five digits.** Trailing zeros do not change leading digits, so multiply the original numbers as a float and divide by 10 whenever it grows large; only the relative precision matters, and a double keeps far more than five digits over 10^4 multiplications.

To decide between the two output forms we also keep the reduced product exactly while it is below `10^10`. Every reduced factor is at least 1, so the running product only grows: once it reaches `10^10` the final number has more than ten digits.

## Steps

1. Count the factors 2 and 5 across the range; `zeros = min` of the two.
2. Walk the range again. For each `i`, divide out 2s and 5s while some of the `zeros` remain to be removed, giving `x`.
3. Update `suffix = suffix · x mod 10^5`, the exact product (until it reaches `10^10`), and the float `lead *= i` (rescaled below `10^10`).
4. If the exact product stayed below `10^10`, return it with `e<zeros>`.
5. Otherwise scale `lead` below `10^5`, take its integer part, and return `lead...suffix(5 digits, zero padded)e<zeros>`.

## Complexity

- **Time:** O((right − left + 1) · log right), dominated by dividing out small factors.
- **Space:** O(1).
