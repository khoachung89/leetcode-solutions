# 810. Chalkboard XOR Game

**Difficulty:** Hard · **Tags:** Array, Math, Bit Manipulation, Brainteaser, Game Theory, Zero-Sum Game, Impartial Game · [Problem on LeetCode](https://leetcode.com/problems/chalkboard-xor-game/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Two players take turns erasing one number from a board, Alice first. A player loses if the XOR of the remaining numbers becomes 0 after their erase; a player whose turn starts with XOR 0 wins. Decide whether Alice wins with perfect play.

## Idea

- If the XOR is already 0, Alice wins immediately.
- Otherwise, with an **even** count, Alice always has a safe move: if every number `a` made `X ^ a = 0`, every number would equal `X`, and an even number of copies of `X` XORs to 0, contradicting `X != 0`. After her safe move Bob faces an odd count, and whatever he does Alice again faces an even count. She never loses on her own move, and the game must end: either Bob makes the XOR 0, or the board empties on Alice's turn (an empty board has XOR 0, so she wins).
- With an **odd** count and non-zero XOR, Bob is the one in the even position after Alice's move, so Bob wins.

So Alice wins exactly when the XOR is 0 or the length is even.

## Steps

1. XOR all numbers.
2. Return `xor == 0 or len(nums) % 2 == 0`.

## Complexity

- **Time:** O(n).
- **Space:** O(1).
