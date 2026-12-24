# 3699. Number of ZigZag Arrays I

**Difficulty:** Hard · **Tags:** Dynamic Programming, Prefix Sum · [Problem on LeetCode](https://leetcode.com/problems/number-of-zigzag-arrays-i/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Count arrays of length `n` with every value in `[l, r]` in which neighbours always differ and no three consecutive values go strictly up twice or strictly down twice. In other words the steps alternate between up and down. Return the count modulo `10^9 + 7`.

## Idea

Only the last value and the direction of the last step matter. Let `up[v]` count arrays whose last step went up and ended at value `l + v`, and `down[v]` those whose last step went down. The next step must turn around:

- `up'[v] = sum of down[u] for u < v`, `down'[v] = sum of up[u] for u > v`.

Prefix and suffix sums make each layer O(m) with `m = r - l + 1`.

Mirror symmetry halves the work: replacing each value `v` by `m - 1 - v` swaps "up" and "down", so `down[v] = up[m - 1 - v]` at every length. Then `up'[v] = sum of up[w] for w >= m - v`, a suffix sum of `up` alone, and the answer is `2 * sum(up)`.

Start at length 2: `up[v] = v` (any smaller first value).

## Steps

1. `up[v] = v` for `v = 0..m-1`.
2. Repeat `n - 2` times: build `next[v]` as the running sum of `up[m-1], up[m-2], ..., up[m-v]`, with `next[0] = 0`.
3. Return `2 * sum(up) mod 10^9 + 7`.

## Complexity

- **Time:** O(n · m).
- **Space:** O(m).
