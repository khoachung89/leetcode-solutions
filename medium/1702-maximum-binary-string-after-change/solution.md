# 1702. Maximum Binary String After Change

**Difficulty:** Medium · **Tags:** String, Greedy · [Problem on LeetCode](https://leetcode.com/problems/maximum-binary-string-after-change/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Two rewrite rules may be applied any number of times to a binary string: `"00"` may become `"10"`, and `"10"` may become `"01"`. Return the largest binary string (as a binary number) that can be reached.

## Idea

Leading ones are already as good as possible, and no rule can turn them into anything better, so leave them alone. From the first zero on, the second rule lets a zero slide left past a one (`"10"` to `"01"`), so every zero after the first can be pulled back until all zeros form one block that starts at the first zero. Inside a block of `z` zeros, the first rule turns the leading `"00"` into `"10"` again and again, leaving `z - 1` ones and a single zero at the end of the block.

No string can do better: the rules never remove the last zero, and the leading ones never change, so the best possible shape is all ones with a single zero; that zero cannot sit further right than `first + zeros - 1`, because each use of the first rule moves the leftmost zero only one place right while using up one zero. So the answer is all ones except one zero at index `first + zeros - 1`. With zero or one zeros the string is already the best.

## Steps

1. Find the index `first` of the first zero; if there is none, return the input.
2. Count the zeros `z`.
3. Return ones everywhere except a zero at index `first + z - 1`.

## Complexity

- **Time:** O(n).
- **Space:** O(n) for the output string.
