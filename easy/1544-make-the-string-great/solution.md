# 1544. Make The String Great

**Difficulty:** Easy · **Tags:** String, Stack · [Problem on LeetCode](https://leetcode.com/problems/make-the-string-great/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Repeatedly delete two neighbouring characters that are the same letter in different cases (like `x` and `X`) until no such pair is left, and return what remains.

## Idea

Deleting a pair can bring two new characters next to each other, which is exactly how bracket matching behaves. Keep the surviving characters on a stack: each new character either cancels the top of the stack or is pushed. The final stack is the answer, and it does not depend on the order of deletions.

## Steps

1. Start with an empty stack.
2. For each character `c`: if the top of the stack is the same letter with the other case (their character codes differ by 32), pop it; otherwise push `c`.
3. Join the stack into a string.

## Complexity

- **Time:** O(n), each character is pushed and popped at most once.
- **Space:** O(n) for the stack.
