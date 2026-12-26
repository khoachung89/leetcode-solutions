# 881. Boats to Save People

**Difficulty:** Medium · **Tags:** Array, Two Pointers, Greedy, Sorting · [Problem on LeetCode](https://leetcode.com/problems/boats-to-save-people/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Each boat holds at most two people and a total weight up to `limit` (no single person exceeds it). Return the fewest boats needed to carry everyone.

## Idea

Sort by weight and look at the heaviest remaining person. They need a boat now. The best partner, if any, is the lightest remaining person: if even the lightest does not fit, nobody does, so the heavy person goes alone. If the lightest fits, pairing them is never worse than any other pairing (an exchange argument: swapping the light person into this boat keeps every other boat feasible). Two pointers from both ends implement this.

## Steps

1. Sort the weights.
2. `i = 0`, `j = n - 1`, `boats = 0`.
3. While `i <= j`: if `people[i] + people[j] <= limit`, move `i` right; always move `j` left and count a boat.
4. Return `boats`.

## Complexity

- **Time:** O(n log n) for the sort.
- **Space:** O(n) for the sorted copy (O(1) extra if sorting in place).
