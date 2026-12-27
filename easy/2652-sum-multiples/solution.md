# 2652. Sum Multiples

**Difficulty:** Easy · **Tags:** Math · [Problem on LeetCode](https://leetcode.com/problems/sum-multiples/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Add up every integer from 1 to `n` that is divisible by at least one of 3, 5 or 7.

## Idea

A loop over `1..n` works for the small limit, but there is a closed form. The multiples of `k` up to `n` are `k, 2k, ..., mk` with `m = n // k`, summing to `k · m(m+1)/2`. Adding the sums for 3, 5 and 7 counts numbers divisible by two of them twice, so subtract the sums for 15, 21 and 35; that removes the multiples of 105 once too often, so add their sum back (inclusion-exclusion).

## Steps

1. Define `S(k) = k · m · (m + 1) / 2` with `m = n // k`.
2. Return `S(3) + S(5) + S(7) - S(15) - S(21) - S(35) + S(105)`.

## Complexity

- **Time:** O(1).
- **Space:** O(1).
