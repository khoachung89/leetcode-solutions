# 2745. Construct the Longest New String

**Difficulty:** Medium · **Tags:** Math, Dynamic Programming, Greedy, Brainteaser · [Problem on LeetCode](https://leetcode.com/problems/construct-the-longest-new-string/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

You have `x` blocks `"AA"`, `y` blocks `"BB"` and `z` blocks `"AB"`. Concatenate some of them in any order so that the result never contains `"AAA"` or `"BBB"`, and return the greatest possible length.

## Idea

Look at which block may follow which:

- After `"AA"` only `"BB"` may come (another `"AA"` or an `"AB"` would make three `A`s).
- After `"BB"` either `"AA"` or `"AB"` may come.
- After `"AB"` either `"AA"` or `"AB"` may come.

So `"AA"` and `"BB"` must strictly alternate, and the `"AB"` blocks form one chain that can sit right before an `"AA"` (or at the very start/end), never breaking the alternation. All `z` of them can always be used.

An alternating chain of `"AA"` and `"BB"` uses `min(x, y)` of each, plus one extra block of the more plentiful kind when `x != y` (it can start or end the chain). Every block has length 2.

## Steps

1. `blocks = 2 * min(x, y) + (1 if x != y else 0) + z`.
2. Return `2 * blocks`.

## Complexity

- **Time:** O(1).
- **Space:** O(1).
