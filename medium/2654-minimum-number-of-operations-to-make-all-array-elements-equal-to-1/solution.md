# 2654. Minimum Number of Operations to Make All Array Elements Equal to 1

**Difficulty:** Medium · **Tags:** Array, Math, Number Theory, Euclidean Algorithm, Greatest Common Divisor · [Problem on LeetCode](https://leetcode.com/problems/minimum-number-of-operations-to-make-all-array-elements-equal-to-1/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Each move picks two neighbours and overwrites one of them with their greatest common divisor. Find the fewest moves that turn every entry into 1, or report -1 if it cannot be done.

## Idea

Once a single 1 exists, it spreads: gcd(1, x) = 1, so each remaining non-1 element costs exactly one move. If the array already holds `ones` ones, the answer is `n - ones`. Otherwise we must manufacture the first 1. Folding a window of length `L` with neighbour gcds takes `L - 1` moves and produces a 1 only if the gcd of the whole window is 1, so we want the shortest window whose gcd is 1. After that, `n - 1` more moves finish the job. If even the full array has gcd above 1, no 1 can ever appear.

## Steps

1. Count the 1s. If there are any, return `n - ones`.
2. For each left end `i`, extend `j` to the right while keeping a running gcd; stop at the first `j` where it reaches 1 and record `j - i + 1`.
3. If no window reaches gcd 1, return -1.
4. Otherwise return `(best - 1) + (n - 1)`.

## Complexity

- **Time:** O(n^2 log M): every window extension is one gcd on values up to M.
- **Space:** O(1).
