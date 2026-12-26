# 2300. Successful Pairs of Spells and Potions

**Difficulty:** Medium · **Tags:** Array, Two Pointers, Binary Search, Sorting · [Problem on LeetCode](https://leetcode.com/problems/successful-pairs-of-spells-and-potions/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

For each spell strength, count how many potions make a product of at least `success` when paired with it. Return these counts in the order of the spells.

## Idea

For a fixed spell `s`, the condition `s * p >= success` is monotone in `p`: once a potion is strong enough, every stronger one is too. So sort the potions once; for each spell the good potions form a suffix of the sorted list.

Where does the suffix start? At the first potion `>= ceil(success / s)`, computed in integers as `(success + s - 1) // s`. A lower-bound binary search finds that index, and the count is `m - index`. Working with the threshold instead of the product also avoids overflow (`success` already needs 64 bits, and products reach 10^10).

## Steps

1. Sort `potions` (length `m`).
2. For each spell `s`: `need = (success + s - 1) // s`.
3. Binary search the first index whose potion is `>= need`; append `m - index`.
4. Return the list of counts.

## Complexity

- **Time:** O((n + m) log m): sorting plus one binary search per spell.
- **Space:** O(m) for the sorted copy (O(1) besides the output if sorting in place).
