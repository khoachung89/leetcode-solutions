# 1003. Check If Word Is Valid After Substitutions

**Difficulty:** Medium · **Tags:** String, Stack · [Problem on LeetCode](https://leetcode.com/problems/check-if-word-is-valid-after-substitutions/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Starting from an empty string, we may repeatedly insert `"abc"` at any position. Decide whether a given string can be built this way.

## Idea

Run the process backwards: a valid string always contains an `"abc"` block somewhere, and removing it leaves another valid string. A stack removes such blocks as soon as they complete, exactly like matching brackets: `a` opens, `b` must follow an open `a`, and `c` closes an `"ab"` sitting on top of the stack.

## Steps

1. Walk the string with an empty stack.
2. Push `a` and `b`.
3. On `c`, the top two entries must be `b` then `a` (top first); pop both, otherwise return false.
4. At the end the string is valid only if the stack is empty.

## Complexity

- **Time:** O(n), each character is pushed and popped at most once.
- **Space:** O(n) for the stack.
