# 2750. Ways to Split Array Into Good Subarrays

**Difficulty:** Medium · **Tags:** Array, Math, Dynamic Programming · [Problem on LeetCode](https://leetcode.com/problems/ways-to-split-array-into-good-subarrays/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

A binary array must be cut into consecutive pieces so that every piece holds exactly one 1. Count the ways to do it, modulo `10^9 + 7`.

## Idea

Each piece owns one 1, so there is exactly one cut between every two neighbouring ones and no other cut. If two neighbouring ones sit at indices `p < q`, that cut can go right after any of the positions `p, p+1, ..., q-1`, which is `q - p` choices, and the choices for different neighbouring pairs are independent. The answer is the product of the gaps `q - p`, or 0 when the array has no 1 at all.

## Steps

1. Walk the array, remembering the index `prev` of the last 1 seen.
2. At each new 1 at index `i`, multiply the answer by `i - prev` (mod `10^9 + 7`) if there was an earlier 1, then set `prev = i`.
3. Return 0 if no 1 was found, else the product (1 for a single 1).

## Complexity

- **Time:** O(n).
- **Space:** O(1).
