# 2953. Count Complete Substrings

**Difficulty:** Hard · **Tags:** Hash Table, String, Sliding Window · [Problem on LeetCode](https://leetcode.com/problems/count-complete-substrings/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Count substrings in which every letter that appears occurs exactly `k` times and any two adjacent letters are at most 2 apart in the alphabet.

## Idea

The adjacency rule never depends on the counts, so cut the word wherever two neighbours are more than 2 apart; no valid substring crosses a cut. Inside one piece, a complete substring with `m` distinct letters has length exactly `m * k`. For each `m` from 1 to 26, slide a window of that fixed length and keep a count of letters whose frequency is exactly `k`; the window is complete when that count equals `m` (then those `m` letters fill all `m * k` places, so no other letter is present).

## Steps

1. Split the word into maximal pieces where neighbouring letters differ by at most 2.
2. For each piece and each `m` in 1..26 with `m * k` not longer than the piece, slide a window of length `m * k`.
3. Update the frequency array and the number of letters at exactly `k` as characters enter and leave.
4. Count the windows where that number equals `m`; sum over everything.

## Complexity

- **Time:** O(26 * n): each `m` slides once over every piece.
- **Space:** O(1) besides the input (26 counters).
