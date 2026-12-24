# 3470. Permutations IV

**Difficulty:** Hard · **Tags:** Array, Math, Combinatorics, Enumeration · [Problem on LeetCode](https://leetcode.com/problems/permutations-iv/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Among permutations of `1..n` in which neighbours always differ in parity, listed in lexicographic order, return the `k`-th one, or an empty list if there are fewer than `k`.

## Idea

Once the parity of the next position is fixed, the rest of an alternating permutation is any ordering of the remaining odd numbers in the odd-type slots and of the remaining even numbers in the even-type slots. So with `o` odd and `e` even numbers left, there are `o! · e!` completions, provided the counts can still alternate.

That count lets us build the answer digit by digit, like finding the k-th permutation: at each position try the allowed values in increasing order; if the completions after a value are fewer than `k`, skip that whole block (`k -= count`), else fix the value and move on. At the first position both parities are allowed when `n` is even, but when `n` is odd only odd values can start (the counts would not alternate otherwise).

Factorials explode quickly, while `k <= 10^15`, so all counts are capped at `2 · 10^15`: any bigger block is certainly larger than `k`.

## Steps

1. Precompute capped factorials up to `n`.
2. `odds = ceil(n/2)`, `evens = floor(n/2)`, no parity requirement yet.
3. For each position, for `v` from 1 to `n` (unused and of the required parity): compute the counts left after using `v`; skip it if they cannot alternate starting with the other parity; otherwise compare `k` with `o! · e!` and either subtract or take `v`.
4. If some position finds no value, `k` was too large: return `[]`.

## Complexity

- **Time:** O(n^2).
- **Space:** O(n).
