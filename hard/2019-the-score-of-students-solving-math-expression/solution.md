# 2019. The Score of Students Solving Math Expression

**Difficulty:** Hard · **Tags:** Array, Hash Table, Math, String, Dynamic Programming, Stack, Memoization · [Problem on LeetCode](https://leetcode.com/problems/the-score-of-students-solving-math-expression/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

An expression of single digits joined by `+` and `*` is given, together with many students' answers. An answer equal to the true value (multiplication first, then addition) earns 5 points. An answer that is wrong, but equals what the expression gives under *some* other order of evaluation (some way of placing brackets), earns 2 points. Anything else earns 0. Return the total.

## Idea

The true value is a standard one-pass evaluation: keep a running product term and add it to the total at every `+`.

"Some order of evaluation" means some full bracketing, and every bracketing has a last operator: the one that joins a bracketed left part and a bracketed right part. So the set of values of `nums[i..j]` is the union, over every operator `k` between them, of `{a op b}` for `a` in the set of the left part and `b` in the set of the right part. That is interval DP, where each cell is a *set* of values rather than one number.

The sets would explode, but students' answers never exceed 1000, and the values only grow or collapse to zero. So every value above 1000 can be merged into one marker `1001` ("too big"). This stays exact: too big plus anything is still too big, too big times a positive number is still too big, and too big times zero is zero, just as for the real value. Each set then holds at most 1002 numbers.

## Steps

1. Split `s` into digits `nums` and operators `ops`.
2. Compute the correct value with the running-term method.
3. `dp[i][i] = {nums[i]}`. For lengths 2 to n and every interval `[i, j]`, for every split `k` in `i..j-1`, add `min(a ops[k] b, 1001)` to `dp[i][j]` for all `a` in `dp[i][k]` and `b` in `dp[k+1][j]`.
4. For each answer: +5 if it equals the correct value, else +2 if it is in `dp[0][n-1]`.

## Complexity

With `n` digits (at most 16) and `V = 1002` possible values per set:

- **Time:** O(n^3 * V^2) in the worst case, which in practice is far smaller because most sets are small; plus O(len(answers)) for scoring.
- **Space:** O(n^2 * V).
