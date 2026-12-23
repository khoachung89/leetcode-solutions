# 60. Permutation Sequence

**Difficulty:** Hard · **Tags:** Math, Recursion · [Problem on LeetCode](https://leetcode.com/problems/permutation-sequence/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

List all orderings of the digits `1` to `n` in increasing (dictionary) order. Return the one in position `k`, counting from 1, as a string.

## Idea

Generating `k` permutations one by one (for example with [31. Next Permutation](../0031-next-permutation/solution.md)) is too slow when `k` is close to `n!`. Instead, count blocks.

In sorted order, the permutations come in `n` blocks of `(n - 1)!`: first all those starting with the smallest digit, then all those starting with the next one, and so on. With a 0-based rank `k`, the leading digit is therefore the one at index `k / (n - 1)!` among the unused digits, and the position inside that block is `k % (n - 1)!`. Repeat with the remaining digits and `(n - 2)!`, then `(n - 3)!`, down to `0!`.

This is writing `k` in the factorial number system: each "digit" of that representation is an index into the shrinking list of unused numbers.

Example, `n = 4`, `k = 9` (rank 8): `8 / 3! = 1` picks `2`, remainder 2; `2 / 2! = 1` picks `3` from `[1, 3, 4]`, remainder 0; then `1`, then `4`. Answer `"2314"`.

## Steps

1. Make the list of digits `1..n` and the factorials `0!..(n - 1)!`.
2. `k = k - 1`.
3. For `pos` from `n - 1` down to `0`: `index = k / pos!`, `k = k % pos!`; remove the digit at `index` from the list and append it to the answer.
4. Return the answer.

## Complexity

- **Time:** O(n²) because of removals from a list, which is tiny since `n <= 9`.
- **Space:** O(n).
