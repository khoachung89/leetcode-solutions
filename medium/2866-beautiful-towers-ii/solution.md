# 2866. Beautiful Towers II

**Difficulty:** Medium · **Tags:** Array, Stack, Monotonic Stack · [Problem on LeetCode](https://leetcode.com/problems/beautiful-towers-ii/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Same task as Beautiful Towers I: pick heights between 1 and `maxHeights[i]` that rise to one peak and then fall, maximizing the total. Now `n` goes up to 10^5, so trying every peak with a linear walk is too slow.

## Idea

Split the mountain at its peak `i`: the answer is `left[i] + right[i] - h[i]`, where `left[i]` is the best non-decreasing arrangement of `0..i` with tower `i` at its full limit, and `right[i]` the mirror image.

To compute `left[i]` fast, let `j` be the nearest index to the left with `h[j] < h[i]`. Every tower in `j+1..i` has a limit of at least `h[i]` and is capped by `h[i]`, so together they contribute `h[i] · (i - j)`. Tower `j` sits at its own full limit, which is exactly the situation `left[j]` already solved. Hence `left[i] = left[j] + h[i] · (i - j)`.

"Nearest smaller to the left" is what a monotonic stack gives: keep indices with strictly increasing heights and pop everything at least as tall as `h[i]`. Each index is pushed and popped once.

## Steps

1. Left to right with a stack: pop while `h[top] >= h[i]`; `j` = top or `-1`; `left[i] = left[j] + h[i]·(i - j)` (with `left[-1] = 0`); push `i`.
2. Right to left the same way for `right[i]`, using `n` as the empty-stack index.
3. Return the maximum of `left[i] + right[i] - h[i]`. Sums reach about 10^14, so C# uses `long`.

## Complexity

- **Time:** O(n), every index enters and leaves each stack once.
- **Space:** O(n) for the two arrays and the stack.
