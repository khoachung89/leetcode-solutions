# 2954. Count the Number of Infection Sequences

**Difficulty:** Hard · **Tags:** Array, Math, Combinatorics, Fermat's Little Theorem · [Problem on LeetCode](https://leetcode.com/problems/count-the-number-of-infection-sequences/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Children stand in a row and some are already sick. Each second exactly one healthy child next to a sick one gets infected. Count the possible orders in which the healthy children get infected, modulo 1e9+7.

## Idea

The healthy children form gaps between sick ones. The order inside each gap and the way the gaps interleave are independent.

- Interleaving: if the gaps have sizes `g1, g2, ...` and there are `H` healthy children in total, the number of ways to merge the gap sequences is the multinomial `H! / (g1! g2! ...)`.
- Inside a gap at the edge of the row, infection comes from one side only, so there is one order.
- Inside a gap between two sick children, each step infects either the leftmost or the rightmost remaining child: two choices for every step except the last, giving `2^(g-1)` orders.

The answer is the multinomial times the product of `2^(g-1)` over inner gaps. Division is done with modular inverses (Fermat's little theorem, since the modulus is prime).

## Steps

1. Precompute factorials up to `n` modulo `M = 1e9+7`.
2. Start with `ans = H!` and `denom = (left edge gap)! * (right edge gap)!`.
3. For each inner gap of size `g > 0`, multiply `denom` by `g!` and `ans` by `2^(g-1)`.
4. Return `ans * denom^(M-2) mod M`.

## Complexity

- **Time:** O(n + s log M) for factorials and the powers, `s` = number of sick children.
- **Space:** O(n) for the factorial table.
