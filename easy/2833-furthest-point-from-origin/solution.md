# 2833. Furthest Point From Origin

**Difficulty:** Easy · **Tags:** String, Counting · [Problem on LeetCode](https://leetcode.com/problems/furthest-point-from-origin/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

A walker on a number line follows a string of moves: `L` steps left, `R` steps right, and `_` may be either. Return the largest distance from 0 the walker can reach at the end.

## Idea

Only the final position matters, and it equals (#R − #L) plus the contribution of the wildcards. To be as far as possible from 0, every `_` should push in the same direction as the current lead of the fixed moves (either direction if they tie). That gives `|#L − #R| + #_`.

## Steps

1. Count `L` and `R`; the rest are `_`.
2. Return `|L − R| + (#_)`.

## Complexity

- **Time:** O(n), one pass over the string.
- **Space:** O(1).
