# 2303. Calculate Amount Paid in Taxes

**Difficulty:** Easy · **Tags:** Array, Simulation · [Problem on LeetCode](https://leetcode.com/problems/calculate-amount-paid-in-taxes/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Income is taxed in brackets: each bracket covers the dollars between the previous bracket's upper bound and its own, at its own percentage. Given the brackets (sorted by upper bound) and an income, return the total tax.

## Idea

Each bracket taxes one slice of the income: from the previous upper bound `prev` up to `min(income, upper)`. Walk the brackets in order, add `slice * percent`, and stop once the income is used up. Keeping the sum as an integer (dollars times percent) and dividing by 100 only at the end avoids rounding noise.

## Steps

1. Set `prev = 0`, `tax = 0`.
2. For each bracket `[upper, percent]`:
   - if `income <= prev`, stop;
   - add `(min(income, upper) - prev) * percent` to `tax`;
   - set `prev = upper`.
3. Return `tax / 100`.

## Complexity

- **Time:** O(b), one pass over the brackets.
- **Space:** O(1).
