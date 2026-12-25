# 3927. Minimize Array Sum Using Divisible Replacements

**Difficulty:** Medium · **Tags:** Array, Hash Table, Math, Greedy, Number Theory · [Problem on LeetCode](https://leetcode.com/problems/minimize-array-sum-using-divisible-replacements/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked
You may overwrite an element with another element's value whenever that value divides it, as often as you like. Find the smallest possible sum of the array.

## Idea
Each replacement swaps a value for one of its divisors, and divisibility is transitive, so an element can only ever take a value that divides its original value. Conversely, let `d` be the smallest array value that divides `x`. The elements holding `d` never need to change (a smaller present divisor of `d` would also divide `x`), so every `x` can be overwritten with `d` in one step from such an element. The answer is the sum of those smallest divisors.

To find them fast, sieve: go through the present values `d` in increasing order and mark every multiple of `d` that has no divisor recorded yet. The first `d` to reach a multiple is its smallest present divisor.

## Steps
1. Mark which values are present (values are at most `10^5`).
2. For `d = 1..max` present, for every multiple `m` of `d` with no entry, set `best[m] = d`.
3. Sum `best[x]` over the array (64-bit).

## Complexity
- **Time:** O(n + V log V), with `V` the largest value (harmonic sum of the sieve).
- **Space:** O(V).
