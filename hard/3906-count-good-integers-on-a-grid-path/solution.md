# 3906. Count Good Integers on a Grid Path

**Difficulty:** Hard · **Tags:** Dynamic Programming · [Problem on LeetCode](https://leetcode.com/problems/count-good-integers-on-a-grid-path/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked
Write each integer of `[l, r]` as 16 digits (with leading zeros) filling a 4 x 4 grid row by row. A fixed monotone path of three downs and three rights visits 7 cells from the top-left to the bottom-right. Count the integers whose 7 visited digits never decrease along the path.

## Idea
The range can hold up to 9·10^15 numbers, so we count instead of enumerating: a **digit DP** over the 16 digit positions. The path only constrains positions that lie on it, and the only thing the future needs to know is the **last digit placed on the path** (the next path digit must be at least that). Off-path digits are free (10 choices) and leave that state unchanged.

The usual trick handles the range: `count(r) - count(l - 1)`, where `count(N)` counts good numbers in `[0, N]`. Inside `count(N)`, we keep:
- `free[v]`: how many prefixes are already strictly smaller than `N`'s prefix and have last path digit `v`; they may continue with any digit;
- the single "tight" prefix equal to `N`'s prefix, with its own last path digit (or marked dead once it breaks the order).

At each position the tight prefix can branch into `free` by choosing a smaller digit.

## Steps
1. Mark the 7 path cells by walking `directions` from cell 0.
2. `count(N)`: pad `N` to 16 digits; start with `free` all zero and the tight prefix alive with last digit 0.
3. For each position: move every `free[last]` forward (on the path to every `d >= last`, off the path ten times into the same `last`); let the tight prefix branch with each digit below `N`'s digit; then advance the tight prefix with `N`'s digit, killing it if it drops below its last path digit.
4. Return the sum of `free` plus 1 if the tight prefix survived (that is `N` itself).
5. Answer `count(r) - count(l - 1)`.

## Complexity
- **Time:** O(16 · 10 · 10) per call, constant.
- **Space:** O(10).
