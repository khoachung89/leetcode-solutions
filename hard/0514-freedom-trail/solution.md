# 514. Freedom Trail

**Difficulty:** Hard · **Tags:** String, Dynamic Programming, Depth-First Search, Breadth-First Search · [Problem on LeetCode](https://leetcode.com/problems/freedom-trail/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

A ring of letters can be turned one step clockwise or anticlockwise at a time; the letter at the top (12 o'clock) can be confirmed with one button press. Starting with the ring's first letter on top, find the fewest total actions (rotation steps plus presses) needed to spell a given key letter by letter.

## Idea

The presses are fixed: one per key letter. Only the rotations vary, and the cost of a rotation depends only on where the ring stands before and after: moving from position `p` to `j` costs `min(|p - j|, n - |p - j|)` steps (the shorter way round).

A greedy "turn to the nearest matching letter" fails, because a letter that is close now may leave the ring far from the next letter. What matters after spelling `i` letters is just **which position is on top**, and it must be one of the positions holding `key[i-1]`. That gives a small DP:

- `cost[j]` = fewest rotations to have spelled `key[0..i]` with position `j` (a copy of `key[i]`) on top;
- `cost_next[j] = min over p of cost[p] + dist(p, j)`, for every position `j` holding the next letter.

Start with only position 0 at cost 0, run the transition once per key letter, and the answer is the smallest final cost plus `len(key)` presses.

Each step only compares positions of two letters, so the work is at most `m * n * n` (n = ring length, m = key length), tiny for the limits (100 each).

## Steps

1. Map every letter to the list of ring positions where it appears.
2. Set `cost = {0: 0}`.
3. For each letter `c` of the key, build `cost_next[j]` for each position `j` of `c` as the minimum of `cost[p] + min(|p - j|, n - |p - j|)` over the current positions `p`; then `cost = cost_next`.
4. Return `min(cost) + len(key)`.

## Complexity

- **Time:** O(m * n^2) in the worst case (every ring letter equal), usually much less.
- **Space:** O(n) for the position lists and two cost layers.
