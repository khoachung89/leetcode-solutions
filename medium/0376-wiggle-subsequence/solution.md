# 376. Wiggle Subsequence

**Difficulty:** Medium · **Tags:** Array, Dynamic Programming, Greedy · [Problem on LeetCode](https://leetcode.com/problems/wiggle-subsequence/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Find the length of the longest subsequence whose consecutive differences strictly alternate in sign (up, down, up, ... or down, up, down, ...). A single element, or two different elements, already count.

## Idea

Keep two numbers while scanning:

- `up` = length of the longest wiggle subsequence so far whose last step goes up;
- `down` = the same, but whose last step goes down.

When `nums[i] > nums[i-1]`, the best sequence ending with a rise is the best one ending with a fall plus this element: `up = down + 1`. Symmetrically for a fall. An equal neighbour changes nothing.

Why is it safe to compare with the immediate neighbour only? Picture the array as a line chart: an optimal wiggle takes one point from each peak and each valley, and every strict change of direction between neighbours marks a new peak or valley. Counting direction changes is exactly what `up` and `down` do, so this is the greedy view and the DP view of the same thing.

## Steps

1. Start with `up = down = 1`.
2. For each `i >= 1`: if the value rises, `up = down + 1`; if it falls, `down = up + 1`; if equal, do nothing.
3. Return `max(up, down)`.

## Complexity

- **Time:** O(n), one pass.
- **Space:** O(1).
