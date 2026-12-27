# 1974. Minimum Time to Type Word Using Special Typewriter

**Difficulty:** Easy · **Tags:** String, Greedy · [Problem on LeetCode](https://leetcode.com/problems/minimum-time-to-type-word-using-special-typewriter/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

The 26 lowercase letters sit on a circle with a pointer that starts at `a`. Each second we may move the pointer one step either way or type the letter under it. Find the fewest seconds needed to type a given word.

## Idea

The letters must be typed in order, so the moves between consecutive letters are independent of each other: from letter `a` to letter `b` the cheapest move is the shorter of the two arcs, `min(d, 26 - d)` with `d = |a - b|`. Add one second per typed letter. Choosing the best arc for each step separately is optimal because a step's choice does not affect where the pointer ends up (it always ends on the target letter).

## Steps

1. Set the current position to 0 (`a`) and `total = 0`.
2. For each letter: `d = |letter - current|`; add `min(d, 26 - d) + 1`; move the current position to the letter.
3. Return `total`.

## Complexity

- **Time:** O(n).
- **Space:** O(1).
