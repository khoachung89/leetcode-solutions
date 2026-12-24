# 3003. Maximize the Number of Partitions After Operations

**Difficulty:** Hard · **Tags:** String, Dynamic Programming, Bit Manipulation, Bitmask · [Problem on LeetCode](https://leetcode.com/problems/maximize-the-number-of-partitions-after-operations/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

A string is cut greedily from the left: each piece is the longest prefix with at most `k` distinct letters. Before cutting you may change at most one character to any lowercase letter. Return the largest number of pieces you can get.

## Idea

Try every change `(i, c)` but evaluate each in O(26) instead of re-running the greedy cut.

- **Before `i` nothing changes.** Simulate the greedy cut of the original string from the left. When we reach `i` we know how many pieces were closed already (`done`) and the letter set `mask` of the open piece (the part before `i`).
- **At `i`.** If `c` is already in `mask`, or `mask` has fewer than `k` letters, `c` joins the open piece, whose letter set becomes `mask | c`. Otherwise `c` cannot join, the open piece closes at `i`, and a new piece starts at `i` with letter set `{c}`.
- **After `i`.** Either way we are at position `i + 1` with some current letter set `M`. The piece ends at the first position where a letter outside `M` pushes the count above `k`. To find it fast, precompute for every position `p` the list of letters in `s[p..]` ordered by their first occurrence (at most 26 entries); walking that list gives the end in O(26).
- **The rest.** From the end position `j` a fresh piece starts on the unchanged string, so the remaining count is `suf[j]`, the number of pieces of `s[j..]` cut greedily. `suf` is filled from right to left with the same "end of piece" helper: `suf[i] = 1 + suf[end(i, {})]`.

The total for a change is `done + 1 + suf[j]` (or `done + 2 + suf[j]` when a new piece started at `i`). Take the maximum, together with the no-change answer `suf[0]`.

## Steps

1. Build `order[p]` (positions of first occurrences in `s[p..]`, increasing) from right to left.
2. `end(p, M)`: walk `order[p]`, count letters not in `M` on top of `|M|`, return the position where the count exceeds `k`, or `n`.
3. Fill `suf` from right to left.
4. Walk `i` from left to right, keeping `done` and `mask` of the greedy cut; for each of the 26 letters compute the total as above.
5. Return the best total.

## Complexity

- **Time:** O(26 · 26 · n) in the worst case, usually much less because `end` stops after `k + 1` new letters.
- **Space:** O(26 · n) for the occurrence lists.
