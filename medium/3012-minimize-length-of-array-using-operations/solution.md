# 3012. Minimize Length of Array Using Operations

**Difficulty:** Medium · **Tags:** Array, Math, Greedy, Number Theory · [Problem on LeetCode](https://leetcode.com/problems/minimize-length-of-array-using-operations/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

An operation takes two positive values `p` and `q`, appends `p % q`, and removes both. Find the shortest length the array can reach.

## Idea

Let `m` be the minimum.

- If some value `v` is not a multiple of `m`, then `v % m` is a new value strictly smaller than `m`. This new minimum `r` can wipe out every other element: `r % big = r`, so pairing `r` with any larger element removes that element and gives `r` back. Everything ends with a single element, answer 1.
- If every value is a multiple of `m`, no operation can create anything smaller than `m` (`m % bigger = m`, and multiples of `m` give multiples of `m`). All larger elements can be absorbed by a copy of `m` (`m % v = m`). What remains are the `cnt` copies of `m`; pairing two of them gives `0`, which is stuck. So the copies pair up and leave `ceil(cnt / 2)` elements.

## Steps

1. Find the minimum `m`.
2. If any value is not divisible by `m`, return 1.
3. Otherwise return `(count of m + 1) // 2`.

## Complexity

- **Time:** O(n).
- **Space:** O(1).
