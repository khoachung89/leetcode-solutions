# 1996. The Number of Weak Characters in the Game

**Difficulty:** Medium · **Tags:** Array, Stack, Greedy, Sorting, Monotonic Stack · [Problem on LeetCode](https://leetcode.com/problems/the-number-of-weak-characters-in-the-game/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Each character has an attack and a defense value. A character is weak if some other character beats it strictly in both. Count the weak characters.

## Idea

Sort by attack from high to low. When we reach a character, everyone seen before has attack at least as large, so the character is weak if the largest defense seen so far is larger than its own, provided that defense belongs to someone with strictly larger attack. The tie-break handles that: within the same attack, sort by defense ascending. Then any earlier character with the same attack has a defense no larger than the current one, so it can never make the running maximum exceed the current defense on its own.

## Steps

1. Sort by attack descending, then defense ascending.
2. Keep `best`, the largest defense seen so far (start at 0).
3. For each character: if its defense is below `best`, count it as weak; otherwise update `best`.

## Complexity

- **Time:** O(n log n) for the sort; the scan is O(n).
- **Space:** O(1) extra besides the sort.
