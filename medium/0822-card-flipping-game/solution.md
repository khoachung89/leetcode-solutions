# 822. Card Flipping Game

**Difficulty:** Medium · **Tags:** Array, Hash Table · [Problem on LeetCode](https://leetcode.com/problems/card-flipping-game/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Each card has a number on its front and one on its back. After flipping any cards we like, a number is good if it is face down on some card and face up on no card. Return the smallest number that can be made good, or 0 if none can.

## Idea

Ask which numbers can never be good. If a card shows `x` on both sides, `x` is face up whichever way that card lies, so `x` is ruled out forever.

Every other number `x` that appears anywhere can be made good: turn every card that has `x` on one side so that `x` faces down. No card has `x` on both sides, so this never puts `x` face up, and these choices do not conflict (each such card has `x` on exactly one side, and other cards are irrelevant to `x`). At least one card shows `x` face down, so `x` is good.

The answer is therefore the smallest number on any side that is not in the "both sides" set.

## Steps

1. Collect `both`: values `x` with `fronts[i] == backs[i] == x`.
2. Scan all fronts and backs and keep the smallest value not in `both`.
3. Return it, or 0 if no value qualified.

## Complexity

- **Time:** O(n).
- **Space:** O(n) for the set.
