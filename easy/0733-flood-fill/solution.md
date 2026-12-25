# 733. Flood Fill

**Difficulty:** Easy · **Tags:** Array, Depth-First Search, Breadth-First Search, Matrix · [Problem on LeetCode](https://leetcode.com/problems/flood-fill/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Starting from one pixel of an image, repaint it and every pixel connected to it through up/down/left/right neighbours of the same original colour with a new colour.

## Idea

This is a connected-component walk on a grid. Paint a pixel as soon as it is pushed, so the colour itself marks it as visited. If the new colour equals the old one, nothing changes, and returning early also avoids an endless loop.

## Steps

1. Remember the starting colour; if it equals the new colour, return the image.
2. Paint the start pixel and push it onto a stack.
3. Pop a pixel; for each of its four neighbours inside the grid that still has the starting colour, paint it and push it.
4. Return the image when the stack is empty.

## Complexity

- **Time:** O(rows · cols)
- **Space:** O(rows · cols) for the stack in the worst case
