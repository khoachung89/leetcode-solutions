# 1047. Remove All Adjacent Duplicates In String

**Difficulty:** Easy · **Tags:** String, Stack · [Problem on LeetCode](https://leetcode.com/problems/remove-all-adjacent-duplicates-in-string/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Keep deleting any two equal neighbouring characters from a string until no such pair is left, and return what remains (the result does not depend on the order of deletions).

## Idea

A deletion can expose a new pair (`abba` becomes `aa`, then empty), so repeated scanning would be quadratic. Instead, process the string left to right and keep the characters that survived so far on a stack. A new character either cancels the top of the stack (they are now neighbours and equal) or is pushed. This handles chains of deletions automatically.

## Steps

1. Start with an empty stack.
2. For each character `c`: if the top equals `c`, pop it; otherwise push `c`.
3. Join the stack from bottom to top and return it.

## Complexity

- **Time:** O(n), each character is pushed and popped at most once.
- **Space:** O(n) for the stack (which is also the output).
