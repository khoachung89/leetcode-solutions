# 925. Long Pressed Name

**Difficulty:** Easy · **Tags:** Two Pointers, String · [Problem on LeetCode](https://leetcode.com/problems/long-pressed-name/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Someone typed a name on a keyboard whose keys sometimes repeat a character when held. Decide whether the typed string could come from the name this way, i.e. each character of the name appears in order, possibly repeated extra times.

## Idea

Walk through `typed` with a pointer `i` into `name`. Each typed character is either the next character of the name (advance `i`) or an extra copy of the key that was just pressed (it equals the previous typed character). Anything else is impossible. Matching the name first when possible is safe: if the next name character equals the previous typed character, consuming it now never hurts, because any further copies can still count as extra presses. At the end the whole name must have been matched.

## Steps

1. `i = 0`.
2. For each index `j` of `typed`: if `i < len(name)` and `name[i] == typed[j]`, advance `i`; else if `j == 0` or `typed[j] != typed[j-1]`, return false.
3. Return `i == len(name)`.

## Complexity

- **Time:** O(len(name) + len(typed)).
- **Space:** O(1).
