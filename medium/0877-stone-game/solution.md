# 877. Stone Game

**Difficulty:** Medium · **Tags:** Array, Math, Dynamic Programming, Minimax, Game Theory, Zero-Sum Game · [Problem on LeetCode](https://leetcode.com/problems/stone-game/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Two players alternately take a whole pile from either end of a row of piles (even count, odd total). Both play optimally; decide whether the first player ends with more stones.

## Idea

For any contiguous segment, let `diff` be the largest lead (own stones minus opponent's) the player about to move can guarantee. Taking the left pile gives `piles[i] - diff(i+1, j)` because the opponent then becomes the player to move on the rest; taking the right pile gives `piles[j] - diff(i, j-1)`. Fill this for increasing segment lengths; a single array suffices because a length-L row only needs length L-1 values. The first player wins when `diff(0, n-1) > 0`.

There is also a neat proof that the answer is always true under these rules: colour the piles alternately; the first player can always take every pile of one colour, and the two colour totals differ because the overall sum is odd. The DP is kept because it is the general technique (it also solves variants without that parity trick).

## Steps

1. `diff = copy of piles` (segments of length 1).
2. For `length` from 2 to n, for each start `i` (with `j = i + length - 1`): `diff[i] = max(piles[i] - diff[i+1], piles[j] - diff[i])`.
3. Return `diff[0] > 0`.

## Complexity

- **Time:** O(n^2).
- **Space:** O(n).
