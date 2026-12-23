# 691. Stickers to Spell Word

**Difficulty:** Hard · **Tags:** Array, Hash Table, String, Dynamic Programming, Backtracking, Bit Manipulation, Memoization, Bitmask · [Problem on LeetCode](https://leetcode.com/problems/stickers-to-spell-word/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Each sticker is a word whose letters can be cut out, and every sticker can be used any number of times. Find the fewest stickers whose letters together can spell the target word, or `-1` if it cannot be done.

## Idea

The target has at most 15 letters, so the set of target positions already covered fits in a bitmask (at most 2^15 states). `dp[mask]` = fewest stickers that cover exactly `mask`. Applying a sticker to a state greedily uses its letters on uncovered positions, giving a bigger mask, so masks only grow and processing them in increasing order is safe.

Pruning: the first uncovered position must be covered by *some* sticker, and the order of stickers does not matter, so from each state we only try stickers that contain that position's letter. This removes many useless transitions.

## Steps

1. Count the letters of each sticker.
2. `dp[0] = 0`, every other state unreached.
3. For each reached `mask` in increasing order, find the first uncovered position `p`.
4. For each sticker that has `target[p]`: copy its counts, cover uncovered positions whose letter is still available, and relax `dp[next] = min(dp[next], dp[mask] + 1)`.
5. Return `dp[full]` (still unreached means `-1`).

## Complexity

- **Time:** O(2^n · S · n), n = target length, S = number of stickers.
- **Space:** O(2^n) for `dp`.
