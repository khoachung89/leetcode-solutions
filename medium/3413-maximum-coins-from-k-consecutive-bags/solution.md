# 3413. Maximum Coins From K Consecutive Bags

**Difficulty:** Medium · **Tags:** Array, Binary Search, Greedy, Sliding Window, Sorting, Prefix Sum · [Problem on LeetCode](https://leetcode.com/problems/maximum-coins-from-k-consecutive-bags/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Bags sit on every integer position of a number line. Non-overlapping segments `[l, r, c]` say that each bag from `l` to `r` holds `c` coins; all other bags are empty. Choose `k` consecutive positions and return the most coins they can hold.

## Idea

Positions go up to 10^9, so we cannot slide over every start. Think about the coin total as the window moves one step right: it gains the value of the cell entering on the right and loses the cell leaving on the left. Between "events" (a window edge crossing a segment boundary) that change is constant, so the total is linear in the start position, and a linear function is maximised at an end of its range. Hence some optimal window either **starts at a segment's left end** or **ends at a segment's right end**.

Case 1, windows starting at each `l_i` (segments sorted): two pointers. `j` moves right while segment `j` fits entirely inside the window, adding its full coins to `cur`; the segment `j` that sticks out on the right adds only its overlap. Before moving to `i + 1`, subtract segment `i` from `cur`. If a single segment is longer than `k`, the window lies inside it and `j` stays at `i`.

Case 2 is case 1 on the **mirrored** line: map `[l, r]` to `[-r, -l]`, so a window ending at `r_i` becomes a window starting at `-r_i`. Running the same routine twice avoids writing a second, mirrored loop.

## Steps

1. Run the routine on the sorted segments.
2. Run it on the mirrored segments `[-r, -l, c]`.
3. Return the larger result.

## Complexity

- **Time:** O(n log n) for sorting; the two pointers are linear.
- **Space:** O(n) for the copies.

Totals reach about 10^12, so C# works in `long`.
