# 2491. Divide Players Into Teams of Equal Skill

**Difficulty:** Medium · **Tags:** Array, Hash Table, Two Pointers, Sorting · [Problem on LeetCode](https://leetcode.com/problems/divide-players-into-teams-of-equal-skill/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Split an even number of players into pairs so that every pair has the same total skill. If that is possible, return the sum over pairs of the product of the two skills; otherwise return -1.

## Idea

Every pair must sum to `total / (n / 2)`. The weakest player can only reach that sum with the strongest one: anyone weaker than the strongest would leave the strongest needing a partner weaker than the weakest. Repeating the argument, after sorting the pairs are forced: the `i`-th smallest with the `i`-th largest.

## Steps

1. Sort the skills.
2. The target sum is `s[0] + s[n - 1]`.
3. For `i` in `0 .. n/2 - 1`, pair `s[i]` with `s[n - 1 - i]`; if their sum is not the target, return -1, else add their product.
4. Return the accumulated chemistry (it can exceed 32 bits, so use a 64-bit total).

## Complexity

- **Time:** O(n log n) for sorting (a counting approach gives O(n)).
- **Space:** O(n) for the sorted copy.
