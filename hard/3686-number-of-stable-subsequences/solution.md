# 3686. Number of Stable Subsequences

**Difficulty:** Hard · **Tags:** Array, Dynamic Programming · [Problem on LeetCode](https://leetcode.com/problems/number-of-stable-subsequences/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Count the non-empty subsequences in which no three elements that sit next to each other in the subsequence share the same parity. The count is returned modulo `10^9 + 7`.

## Idea

Whether a new element may be appended to a subsequence depends only on two facts about that subsequence: the parity of its last element and how many elements of that parity end it (1 or 2). So four counters are enough:

- `one[p]`: subsequences ending in parity `p` with a run of length 1,
- `two[p]`: subsequences ending in parity `p` with a run of length 2.

When an element of parity `p` arrives it can:
- start a new subsequence on its own, or follow any subsequence ending in the other parity: these all land in `one[p]`;
- follow a subsequence in `one[p]`, which then moves to `two[p]`;
- never follow one in `two[p]` (that would make three in a row).

Taking or skipping the element is handled by adding the new counts to the old ones, both computed from the values before this element.

## Steps

1. Set all four counters to 0.
2. For each `x` with parity `p` (other parity `q`): `addOne = one[q] + two[q] + 1`, `addTwo = one[p]`; then `one[p] += addOne`, `two[p] += addTwo` (mod).
3. Return the sum of the four counters.

## Complexity

- **Time:** O(n).
- **Space:** O(1).
