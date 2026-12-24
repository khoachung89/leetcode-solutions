# 3352. Count K-Reducible Numbers Less Than N

**Difficulty:** Hard · **Tags:** Math, String, Dynamic Programming, Combinatorics · [Problem on LeetCode](https://leetcode.com/problems/count-k-reducible-numbers-less-than-n/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

One operation replaces a number with the count of 1 bits in its binary form. A number is k-reducible if at most `k` operations bring it to 1. Given an upper bound `n` as a binary string and `k`, count the positive integers below `n` that are k-reducible, modulo 10^9 + 7.

## Idea

After the first operation every number below `n` becomes its popcount `c`, which is at most `len(s)` (at most 800). So a number with popcount `c` is k-reducible exactly when `1 + steps[c] <= k`, where `steps[1] = 0` and `steps[c] = 1 + steps[popcount(c)]` (the number 1 itself has popcount 1 and needs 0 operations, which also fits since `k >= 1`). What is left is the classic count: how many numbers below `n` have exactly `c` set bits. Walk the bits of `s`; at each `1` you may put a `0` there instead, after which the remaining lower bits are free, giving `C(free, c - onesSoFar)` numbers. Doing this for every `1` and every `c` at once is a single loop adding `C(free, j)` to bucket `onesSoFar + j`.

## Steps

1. Fill `steps[c]` for `c = 1..len(s)`.
2. Build Pascal's triangle up to `len(s)` modulo 10^9 + 7.
3. Scan `s`; for each `1` at position `i` with `free = len(s) - i - 1` lower bits, add `C(free, j)` to `withOnes[ones + j]` for every `j`, then increase `ones`.
4. Sum `withOnes[c]` over the `c >= 1` with `1 + steps[c] <= k`.

## Complexity

- **Time:** O(L^2) for `L = len(s)` (Pascal's triangle and the scan).
- **Space:** O(L^2) for the binomials.
