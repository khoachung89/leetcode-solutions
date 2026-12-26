# 2028. Find Missing Observations

**Difficulty:** Medium · **Tags:** Array, Math, Simulation · [Problem on LeetCode](https://leetcode.com/problems/find-missing-observations/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Some six-sided dice rolls are known and `n` more were lost. Given the known rolls and the exact mean of all of them together, produce any `n` die values that make the mean come out right, or an empty array if that cannot happen.

## Idea

The mean fixes the total: all `m + n` rolls must add up to `mean * (m + n)`. Subtracting the known rolls gives the total the missing ones must reach. Each die shows 1 to 6, so `n` dice can make any total from `n` to `6n` and nothing outside that range. If the total fits, split it as evenly as possible: every die gets `total / n` (rounded down) and the first `total % n` dice get one more. Those values all lie between 1 and 6 because the total is between `n` and `6n`.

## Steps

1. Compute `need = mean * (len(rolls) + n) - sum(rolls)`.
2. If `need < n` or `need > 6n`, return `[]`.
3. Let `base = need / n` and `extra = need % n` (integer division).
4. Return `extra` copies of `base + 1` followed by `n - extra` copies of `base`.

## Complexity

- **Time:** O(m + n), one pass to sum the known rolls and one to build the answer.
- **Space:** O(n) for the answer.

## Tests

Many lists of dice give the right mean, so the tests use the `missingRolls` validator: `n` values in `1..6` with the right total, and `[]` exactly when the needed total is outside `n..6n`. Extra cases include totals that are too small (even negative) or too large, the exact edges `n` and `6n`, and `n = 100000`.
