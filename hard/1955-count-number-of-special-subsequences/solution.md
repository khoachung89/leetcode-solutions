# 1955. Count Number of Special Subsequences

**Difficulty:** Hard · **Tags:** Array, Dynamic Programming · [Problem on LeetCode](https://leetcode.com/problems/count-number-of-special-subsequences/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

The array holds only 0, 1 and 2. Count (modulo `10^9 + 7`) the subsequences, chosen by index, that consist of one or more 0s, followed by one or more 1s, followed by one or more 2s.

## Idea

Classify every partial subsequence by the phase it has reached:

- `end0`: one or more 0s (`0+`),
- `end01`: `0+1+`,
- `end012`: `0+1+2+` (complete).

Process the array left to right. When we see a `0`, each existing `end0` sequence can either ignore it or take it, and the `0` can also start a brand new sequence: `end0 = 2 * end0 + 1`. When we see a `1`, each `end01` sequence can ignore or take it, and every `end0` sequence can take it to enter the next phase: `end01 = 2 * end01 + end0`. A `2` works the same way: `end012 = 2 * end012 + end01`. Sequences in other phases cannot use the element, so they stay unchanged.

## Steps

1. Set `end0 = end01 = end012 = 0`.
2. For each `x`: apply the matching update above, modulo `10^9 + 7`.
3. Return `end012`.

## Complexity

- **Time:** O(n).
- **Space:** O(1).
