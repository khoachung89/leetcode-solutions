# 2696. Minimum String Length After Removing Substrings

**Difficulty:** Easy · **Tags:** String, Stack, Simulation · [Problem on LeetCode](https://leetcode.com/problems/minimum-string-length-after-removing-substrings/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

You may delete any occurrence of `"AB"` or `"CD"` from an uppercase string, as many times as you like; a deletion can bring new pairs together. Return the shortest length you can reach.

## Idea

This is bracket matching with two kinds of brackets: `A` opens what `B` closes, `C` opens what `D` closes. Push characters on a stack; when the incoming character closes the pair whose opener sits on top, pop instead of pushing. Popping exposes the character underneath, which handles the chain reactions (`"CABD"` → `"CD"` → `""`). The two pairs share no letters, so the removal order never matters and the stack's final size is the minimum.

## Steps

1. Scan the string with an empty stack.
2. If the top is `A` and the character is `B`, or the top is `C` and the character is `D`, pop.
3. Otherwise push the character.
4. Return the stack size.

## Complexity

- **Time:** O(n).
- **Space:** O(n) for the stack.
