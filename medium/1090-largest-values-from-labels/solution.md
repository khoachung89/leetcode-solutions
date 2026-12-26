# 1090. Largest Values From Labels

**Difficulty:** Medium · **Tags:** Array, Hash Table, Greedy, Sorting, Counting · [Problem on LeetCode](https://leetcode.com/problems/largest-values-from-labels/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Items have a value and a label. Choose at most `numWanted` items, using no label more than `useLimit` times, so that the sum of chosen values is as large as possible.

## Idea

Look at items from the most valuable down. Taking the current item is never worse than skipping it, as long as its label still has room: any solution that skips it could swap a smaller item (of the same label, or an extra slot) for it without breaking a rule. So a single greedy pass over the sorted items, with a counter per label, gives the optimum.

## Steps

1. Sort item indexes by value, largest first.
2. Keep `used[label]`, `taken` and `total`.
3. For each item: stop when `taken == numWanted`; if `used[label] < useLimit`, take it (update the three counters); otherwise skip it.
4. Return `total`.

## Complexity

- **Time:** O(n log n) for the sort.
- **Space:** O(n) for the order and the label counters.
