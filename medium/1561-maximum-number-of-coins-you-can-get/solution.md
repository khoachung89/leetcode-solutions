# 1561. Maximum Number of Coins You Can Get

**Difficulty:** Medium · **Tags:** Array, Math, Greedy, Sorting, Game Theory · [Problem on LeetCode](https://leetcode.com/problems/maximum-number-of-coins-you-can-get/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

There are `3n` piles of coins. In each round we pick any three piles; Alice takes the largest, we take the second largest and Bob takes the smallest. Choosing the triples well, how many coins can we collect at most?

## Idea

We always lose the biggest pile of a triple to Alice, and we can never get one of the `n` smallest piles without wasting it: some pile must go to Bob each round, so it is best to feed Bob the `n` smallest piles, which are worthless to us anyway. The remaining `2n` piles, sorted, are paired up from the top: Alice takes the largest, we take the next, Alice the next, and so on. In ascending order that means we get the piles at indexes `n, n+2, n+4, ...`. An exchange argument shows no other grouping does better: our k-th best pile can be at most the 2k-th largest overall, and this plan achieves exactly that for every k.

## Steps

1. Sort the piles in ascending order.
2. Let `n = len / 3`.
3. Sum the piles at indexes `n, n + 2, n + 4, ...` up to the end.

## Complexity

- **Time:** O(m log m) for sorting the `m = 3n` piles.
- **Space:** O(m) for the sorted copy (O(1) extra if sorting in place).
