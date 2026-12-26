# 473. Matchsticks to Square

**Difficulty:** Medium · **Tags:** Array, Dynamic Programming, Backtracking, Bit Manipulation, Bitmask · [Problem on LeetCode](https://leetcode.com/problems/matchsticks-to-square/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Decide whether all the given matchsticks (each used exactly once, never broken) can be arranged into the four sides of a square.

## Idea

Each side must have length `total / 4`, so the question becomes: can the sticks be split into four groups with that exact sum? With at most 15 sticks we can search by trying to put each stick on one of the four sides, but the search needs pruning to be fast:

- If the total is not divisible by 4, or one stick is longer than a side, answer false right away.
- Place the **longest sticks first**. Long sticks have few legal places, so bad branches die near the top of the tree.
- Never let a side exceed the target length.
- If two sides currently have the same length, putting the stick on either one leads to the same situation, so try only the first. This also means an empty stick is tried on only one empty side.

When every stick is placed without any side going over, all four sides are exactly `total / 4`, because their sum is the total.

## Steps

1. Check `total % 4 == 0`, at least 4 sticks and the longest stick `<= side`.
2. Sort the sticks in descending order; `sides = [0, 0, 0, 0]`.
3. `place(i)`: if `i` is past the last stick return true. For each side `s`, skip it if adding stick `i` exceeds the target or if an earlier side has the same length; otherwise add the stick, recurse on `i + 1`, and undo on failure.
4. Return `place(0)`.

## Complexity

- **Time:** O(4^n) in the worst case, far less in practice thanks to the pruning (n ≤ 15).
- **Space:** O(n) recursion depth.
