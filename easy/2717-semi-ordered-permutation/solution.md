# 2717. Semi-Ordered Permutation

**Difficulty:** Easy · **Tags:** Array, Simulation · [Problem on LeetCode](https://leetcode.com/problems/semi-ordered-permutation/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked
Using swaps of neighbouring elements, bring `1` to the front and `n` to the back of a permutation of `1..n`. Return the fewest swaps needed.

## Idea
Moving `1` from index `i` to the front costs `i` swaps, and moving `n` from index `j` to the back costs `n - 1 - j`. These two trips are independent unless `n` stands before `1` (`j < i`): then at one moment they are neighbours and a single swap moves both of them, so one swap is saved.

## Steps
1. Find `i`, the index of 1, and `j`, the index of n.
2. `moves = i + (n - 1 - j)`.
3. If `i > j`, subtract 1.

## Complexity
- **Time:** O(n).
- **Space:** O(1).
