# 3518. Smallest Palindromic Rearrangement II

**Difficulty:** Hard · **Tags:** Hash Table, Math, String, Combinatorics, Counting · [Problem on LeetCode](https://leetcode.com/problems/smallest-palindromic-rearrangement-ii/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

The input is a palindrome. Among its distinct palindromic rearrangements, return the `k`-th smallest in lexicographic order, or an empty string if there are fewer than `k`.

## Idea

Again only the first half matters: the palindromes correspond one to one with the distinct arrangements of the half's letters. So the task is to find the `k`-th smallest distinct permutation of a multiset, which is done letter by letter: try letters from `a` upward at the current position; the number of arrangements that start with that letter is the multinomial coefficient of the remaining counts. If that number is less than `k`, skip all of them (`k -= count`) and try the next letter; otherwise fix the letter and move on.

The counts can be astronomically large (half length up to 5000), but we only ever compare them with `k <= 10^6`, so compute them capped at `k`. A multinomial is a product of binomials `C(total, c)`; each binomial is built with `r = r * (a - i) / (i + 1)`, which stays exact, and since `C(a, i)` only grows while `i <= a / 2`, we can stop as soon as it reaches `k`. That keeps every count tiny and the loops short.

## Steps

1. Count half of every letter; remember the middle letter for odd length.
2. If the capped number of arrangements of the half is below `k`, return `""`.
3. For each position, try letters in order: decrement its count and compute the capped arrangements of the rest; if at least `k`, keep the letter, else subtract them from `k` and restore the count.
4. Return half + middle + reversed half.

## Complexity

- **Time:** O(n * 26 * 26 * c) where `c` is the small number of steps a capped binomial needs; fast in practice.
- **Space:** O(n).
