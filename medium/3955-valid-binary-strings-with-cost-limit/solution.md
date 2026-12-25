# 3955. Valid Binary Strings With Cost Limit

**Difficulty:** Medium · **Tags:** String, Backtracking, Bit Manipulation, Enumeration · [Problem on LeetCode](https://leetcode.com/problems/valid-binary-strings-with-cost-limit/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked
List every binary string of length `n` with no two adjacent `'1'`s whose cost, the sum of the indexes holding a `'1'`, is at most `k`. Any order is accepted.

## Idea
Build the string left to right with backtracking. At index `i` we can always write `'0'`; we may write `'1'` only if the previous character is not `'1'` and the running cost plus `i` stays within `k`. Because the cost only grows, a branch that would exceed `k` can be cut immediately, so every leaf of the search is a valid string and no work is wasted on invalid ones beyond a constant per node.

## Steps
1. Recurse with `(i, cost, previousWasOne)` and a shared character buffer.
2. At `i == n`, record the buffer.
3. Try `'0'`; then try `'1'` when allowed by both rules.

## Complexity
- **Time:** O(n * F) where `F` is the number of valid strings (at most a Fibonacci number, about 377 for `n = 12`).
- **Space:** O(n) recursion depth plus the output.
