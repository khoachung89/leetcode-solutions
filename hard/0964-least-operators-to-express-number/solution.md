# 964. Least Operators to Express Number

**Difficulty:** Hard · **Tags:** Math, Dynamic Programming, Memoization · [Problem on LeetCode](https://leetcode.com/problems/least-operators-to-express-number/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Build an expression that uses only the number `x` and the operators `+ - * /` (usual precedence, no parentheses, no unary minus) and evaluates to `target`. Return the fewest operators such an expression can have.

## Idea

Without parentheses the expression is a sum and difference of terms, and each useful term is a power of `x`: `x^k` written as `x*x*...*x` (k - 1 multiplications) for `k >= 1`, or `x/x` for 1. Counting the `+` or `-` in front of each term, one term `x^k` costs `k` operators for `k >= 1` and 2 for `x^0`; the very first term has no sign in front, so subtract 1 at the end.

So `target` is a signed sum of powers of `x`. Look at it in base `x`, lowest digit first. At digit `k` with value `d` we either add `d` copies of `x^k`, or subtract `x - d` copies and carry 1 into the next digit (overshoot and come back). Two running costs capture this:

- `pos`: the cheapest way to build the part of `target` below `x^(k+1)` exactly;
- `neg`: the cheapest way to build `x^(k+1)` minus that part (that is, we will owe one extra `x^(k+1)`).

Each new digit combines the two previous states in two ways, and at the end we either stop with `pos` or pay one more power (`k` operators) for the outstanding carry.

## Steps

1. Set `pos = neg = 0`, `k = 0`.
2. While `target > 0`: take `d = target % x`, `target //= x`.
   - If `k = 0`: `pos = 2d`, `neg = 2(x - d)`.
   - Else: `pos' = min(d·k + pos, (d + 1)·k + neg)` and `neg' = min((x - d)·k + pos, (x - d - 1)·k + neg)`.
   - Increase `k`.
3. Return `min(pos, k + neg) - 1`.

## Complexity

- **Time:** O(log_x target), one step per base-x digit.
- **Space:** O(1).
