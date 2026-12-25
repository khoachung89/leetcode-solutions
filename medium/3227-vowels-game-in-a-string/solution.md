# 3227. Vowels Game in a String

**Difficulty:** Medium · **Tags:** Math, String, Brainteaser, Game Theory · [Problem on LeetCode](https://leetcode.com/problems/vowels-game-in-a-string/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Alice and Bob take turns deleting a non-empty substring: Alice's must hold an odd number of vowels, Bob's an even number. Alice starts, and whoever cannot move loses. Decide whether Alice wins.

## Idea

Let `v` be the number of vowels in the whole string.

- `v = 0`: Alice has no legal move and loses at once.
- `v` odd: Alice deletes the whole string and Bob has nothing left.
- `v` even and positive: Alice deletes a substring with `v - 1` vowels (odd), leaving exactly one vowel. Any substring Bob removes contains 0 vowels (it cannot contain an even positive number), so after his move one vowel remains and Alice deletes everything that is left.

So Alice wins exactly when the string contains at least one vowel.

## Steps

1. Return true if any character is a vowel, otherwise false.

## Complexity

- **Time:** O(n).
- **Space:** O(1).
