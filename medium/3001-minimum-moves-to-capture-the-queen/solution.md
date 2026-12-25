# 3001. Minimum Moves to Capture The Queen

**Difficulty:** Medium · **Tags:** Math, Enumeration · [Problem on LeetCode](https://leetcode.com/problems/minimum-moves-to-capture-the-queen/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

On an 8 x 8 board there is a white rook, a white bishop and a black queen. Count the fewest moves of the white pieces needed to take the queen (the queen never moves).

## Idea

The answer is never more than 2: the rook can always step onto the queen's row (or column) and then slide onto her, and the bishop can never block both of those routes. So we only need to decide whether one move suffices. That happens exactly when one piece already shares a line with the queen and the other piece is not standing strictly between them on that line:

- rook on the queen's row or column, bishop not between them on it;
- bishop on one of the queen's diagonals (`c - d == e - f` or `c + d == e + f`), rook not between them on that diagonal.

"Strictly between" on a line is a comparison of one coordinate once we know all three squares lie on that line.

## Steps

1. If `a == e` and the bishop is not on that row strictly between columns `b` and `f`, return 1.
2. If `b == f` and the bishop is not on that column strictly between rows `a` and `e`, return 1.
3. For each diagonal direction, if the bishop shares it with the queen and the rook is not on it strictly between them, return 1.
4. Otherwise return 2.

## Complexity

- **Time:** O(1).
- **Space:** O(1).
