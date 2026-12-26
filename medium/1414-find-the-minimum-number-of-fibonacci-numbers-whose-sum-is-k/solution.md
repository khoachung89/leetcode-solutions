# 1414. Find the Minimum Number of Fibonacci Numbers Whose Sum Is K

**Difficulty:** Medium · **Tags:** Math, Greedy · [Problem on LeetCode](https://leetcode.com/problems/find-the-minimum-number-of-fibonacci-numbers-whose-sum-is-k/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Write `k` as a sum of Fibonacci numbers (1, 1, 2, 3, 5, ...; repeats allowed) using as few terms as possible, and return that number of terms.

## Idea

Always take the largest Fibonacci number `F` that does not exceed `k`. Why this is optimal: some optimal sum never uses two consecutive Fibonacci numbers (`F(i) + F(i+1)` merges into `F(i+2)`, one term fewer) and never uses the same one twice (`2·F(i) = F(i+1) + F(i-2)`, which can then be merged again). A sum of distinct, non-consecutive Fibonacci numbers whose largest term is `F(j)` is always smaller than `F(j+1)`. So if such a sum equals `k` and `F(j)` is the largest Fibonacci number that is at most `k`, its largest term must be exactly `F(j)`: a smaller top term could not reach `k`. Removing `F(j)` and repeating the argument on the rest shows the greedy choice is forced at every step. This is Zeckendorf's representation.

There are only about 45 Fibonacci numbers up to 10^9, so the list is tiny.

## Steps

1. Build the Fibonacci numbers up to `k`.
2. Walk the list from the largest down; whenever the current number fits in the remaining `k`, subtract it and count one term.
3. Stop when `k` reaches 0 and return the count.

## Complexity

- **Time:** O(log k), the number of Fibonacci numbers up to `k` grows logarithmically.
- **Space:** O(log k) for the list.
