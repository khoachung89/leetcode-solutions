# 546. Remove Boxes

**Difficulty:** Hard · **Tags:** Array, Dynamic Programming, Memoization · [Problem on LeetCode](https://leetcode.com/problems/remove-boxes/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

A row of coloured boxes is given. In one move you take away a maximal run of adjacent boxes of the same colour, `t` boxes long, and earn `t * t` points; the remaining boxes close the gap. Return the highest total score possible once all boxes are gone.

## Idea

A plain interval DP `best(l, r)` does not work: how much the leftmost box is worth depends on boxes **outside** the interval that may later join it. Removing what lies between two boxes of the same colour lets them merge, and merging is what makes squares pay.

So add the missing information as a third parameter:

`best(l, r, k)` = best score for `boxes[l..r]` when `k` extra boxes of colour `boxes[l]` are already stuck to the left of `l` (they were brought there by earlier removals).

For the box at `l` (together with its `k` companions) there are only two kinds of fate:

1. **Remove it now**: score `(k + 1)^2 + best(l + 1, r, 0)`.
2. **Keep it for later**: pick some `m` in `(l, r]` with `boxes[m] == boxes[l]`, clear everything between them first (`best(l + 1, m - 1, 0)`), and then the group has grown by one in front of `m`: `best(m, r, k + 1)`.

Two speed-ups that do not change the answer:

- A run of equal boxes at the left end is absorbed into `k` straight away (`l++`, `k++`).
- In option 2, only the first box of each run is tried as `m`; a later box of the same run cannot do better, because the run would join anyway.

There are O(n^3) states and O(n) choices each, so O(n^4) in the worst case; with n <= 100 and the pruning above, real inputs run much faster. The memo uses 0 for "not computed", which is safe because any non-empty range scores at least 1.

## Steps

1. `best(l, r, k)`: if `l > r` return 0.
2. While `boxes[l + 1] == boxes[l]` (within range), move `l` right and increase `k`.
3. Return the memoized value if present.
4. `res = (k + 1)^2 + best(l + 1, r, 0)`.
5. For each `m` from `l + 2` to `r` where `boxes[m] == boxes[l]` and `boxes[m - 1] != boxes[m]`: `res = max(res, best(l + 1, m - 1, 0) + best(m, r, k + 1))`.
6. Store and return `res`; the answer is `best(0, n - 1, 0)`.

## Complexity

- **Time:** O(n^4) in the worst case (O(n^3) states, O(n) choices each).
- **Space:** O(n^3) for the memo table, plus O(n) recursion depth.
