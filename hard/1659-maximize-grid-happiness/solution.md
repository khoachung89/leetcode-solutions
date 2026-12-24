# 1659. Maximize Grid Happiness

**Difficulty:** Hard · **Tags:** Dynamic Programming, Bit Manipulation, Memoization, Bitmask · [Problem on LeetCode](https://leetcode.com/problems/maximize-grid-happiness/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Place at most a given number of introverts and extroverts on the cells of a small `m x n` grid (not everyone has to be placed). Introverts start with 120 points and lose 30 per occupied neighbour; extroverts start with 40 and gain 20 per occupied neighbour. Maximize the total score.

## Idea

Fill the grid one cell at a time in row-major order. When we decide cell `pos`, its score interactions with already-decided cells only involve its upper and left neighbours, and both lie among the last `n` decided cells. So the state is: the position, the contents (empty / introvert / extrovert) of the last `n` cells as a base-3 number, and how many of each kind remain. That is at most 25 * 3^5 * 7 * 7 states, each with 3 choices.

Count each neighbouring pair once, when the second of the two is placed: the pair changes the total by -60 for two introverts, -10 for introvert + extrovert (-30 + 20) and +40 for two extroverts.

## Steps

1. Encode the last `n` cells in base 3; the most significant digit is the cell directly above, the least significant is the cell to the left (ignore it at the start of a row).
2. `dfs(pos, mask, ic, ec)`: stop with 0 when the grid is done or nobody is left.
3. Option 1: leave the cell empty, shift a 0 into the mask.
4. Option 2/3: if people of that kind remain, add the base score plus the pair changes with the upper and left neighbour, shift the new state into the mask, and recurse.
5. Memoize and return the best option.

## Complexity

- **Time:** O(m * n * 3^n * I * E), about 300k states with O(1) work each.
- **Space:** O(m * n * 3^n * I * E) for the memo.
