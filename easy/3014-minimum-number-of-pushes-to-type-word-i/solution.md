# 3014. Minimum Number of Pushes to Type Word I

**Difficulty:** Easy · **Tags:** Math, String, Greedy · [Problem on LeetCode](https://leetcode.com/problems/minimum-number-of-pushes-to-type-word-i/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Map letters to the 8 phone keys `2..9` however you like; typing the `j`-th letter on a key costs `j` presses. The word has distinct letters. Find the minimum number of presses to type it.

## Idea

Every letter appears once, so each costs only its position on its key. The cheapest layout gives 8 letters position 1, the next 8 position 2, and so on. The `i`-th letter (0-based) costs `i // 8 + 1`.

## Steps

1. Sum `i // 8 + 1` for `i = 0 .. len(word) - 1`.

## Complexity

- **Time:** O(n), or O(1) with a closed formula.
- **Space:** O(1).
