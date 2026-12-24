# 3869. Count Fancy Numbers in a Range

**Difficulty:** Hard · **Tags:** Math, Dynamic Programming · [Problem on LeetCode](https://leetcode.com/problems/count-fancy-numbers-in-a-range/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked
Call a number "good" when its decimal digits strictly rise or strictly fall (every one-digit number counts). A number is "fancy" when it is good itself or its digit sum is good. Count the fancy numbers between `l` and `r` (up to 10^15).

## Idea
Split the fancy numbers into two disjoint groups:
- numbers whose **digit sum is good**; the digit sum is at most 9 * 16 = 144, so "good digit sum" is a property of a small value, and counting numbers up to `n` by digit sum is a classic digit DP;
- numbers that are **good themselves but whose digit sum is not good**. Good numbers are tiny in count: a strictly rising number is a subset of the digits 1..9 (511 of them) and a strictly falling one a subset of 0..9 starting with a nonzero digit (about 1000). We list them all and test each one.

The answer is `G(r) - G(l - 1)` plus the listed good numbers inside `[l, r]` whose digit sum is not good, where `G(n)` counts the integers in `[0, n]` with a good digit sum.

## Steps
1. Mark which values `0..144` are good.
2. Precompute `ways[m][t]`: how many strings of `m` digits add up to `t`.
3. `G(n)`: walk the digits of `n`; at each position try every smaller digit `d`, after which the remaining `m` digits are free, and add `ways[m][t]` for every `t` that makes the total sum good. Finally check `n` itself.
4. Generate every strictly rising and strictly falling number by DFS (one-digit numbers once).
5. Add the generated numbers in `[l, r]` whose digit sum is not good.

## Complexity
- **Time:** O(D * 10 * S) for the digit DP with D = 16 digits and S = 145 sums, plus about 1500 generated numbers.
- **Space:** O(D * S).
