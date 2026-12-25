# 2998. Minimum Number of Operations to Make X and Y Equal

**Difficulty:** Medium · **Tags:** Dynamic Programming, Breadth-First Search, Memoization · [Problem on LeetCode](https://leetcode.com/problems/minimum-number-of-operations-to-make-x-and-y-equal/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Starting from `x`, each operation is: divide by 11 if divisible, divide by 5 if divisible, subtract 1, or add 1. Find the fewest operations to reach `y`.

## Idea

If `x ≤ y`, division only makes things worse, so the answer is `y - x`. Otherwise one option is to walk down `x - y` steps. The only way to do better is to divide, and before dividing by `d` (5 or 11) it is enough to move to one of the two nearest multiples of `d`: down by `x mod d` steps or up by `d - x mod d` steps. Moving further would cost a full `d` extra steps to save at most one step after the division. That gives the recursion

`f(x) = min(x - y, r5 + 1 + f(x/5), 5 - r5 + 1 + f(x/5 + 1), r11 + 1 + f(x/11), 11 - r11 + 1 + f(x/11 + 1))`

with memoisation. The values shrink geometrically, so very few states are visited. A BFS over `[0, 2·max(x, y)]` is the alternative; it was used to cross-check the recursion.

## Steps

1. If `v ≤ y`, return `y - v`.
2. Otherwise take the minimum of walking down and the four "adjust then divide" options, recursing on the quotients.
3. Cache results by `v`.

## Complexity

- **Time:** O(log x) distinct states, about 4 branches each.
- **Space:** O(log x) for the memo and recursion.
