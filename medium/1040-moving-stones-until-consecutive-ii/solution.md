# 1040. Moving Stones Until Consecutive II

**Difficulty:** Medium · **Tags:** Array, Math, Sliding Window, Sorting · [Problem on LeetCode](https://leetcode.com/problems/moving-stones-until-consecutive-ii/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Stones sit at distinct positions on a number line. A move takes a stone that is currently at either end and places it on an empty spot where it is no longer an end. The game stops when the stones occupy consecutive positions. Return the minimum and the maximum number of moves.

## Idea

Sort the positions.

- **Maximum.** The first move must take an endpoint and drop it inside, which gives up the gap next to that endpoint (`s[1] - s[0] - 1` or `s[n-1] - s[n-2] - 1`). After that we can always shuffle the current endpoint one empty slot inward, so every remaining empty slot costs one move. Empty slots between `s[1]` and `s[n-1]` number `s[n-1] - s[1] - (n - 2)`; take the better of the two sides.
- **Minimum.** The final block is some window of `n` consecutive positions. If a window already holds `c` stones, the other `n - c` stones can usually be moved into it one by one. The single exception is when `n - 1` stones are already packed consecutively and the last one is far away (like `1,2,3,4,10`): an endpoint cannot land on the free slot at the edge of the block, so it takes 2 moves.

## Steps

1. Sort the stones.
2. `most = max(s[n-1] - s[1], s[n-2] - s[0]) - (n - 2)`.
3. Slide a window over the sorted list: for each right index `j`, advance `i` while `s[j] - s[i] + 1 > n`. The window holds `j - i + 1` stones.
4. If it holds `n - 1` stones that span exactly `n - 1` positions, the candidate is 2; otherwise it is `n - (j - i + 1)`. Keep the smallest.
5. Return `[least, most]`.

## Complexity

- **Time:** O(n log n) for sorting; the window pass is O(n).
- **Space:** O(n) for the sorted copy.
