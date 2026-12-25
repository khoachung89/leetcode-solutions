# 2871. Split Array Into Maximum Number of Subarrays

**Difficulty:** Medium · **Tags:** Array, Greedy, Bit Manipulation · [Problem on LeetCode](https://leetcode.com/problems/split-array-into-maximum-number-of-subarrays/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Cut the array into contiguous pieces so that the sum of the bitwise ANDs of the pieces is as small as possible, and among all such cuts use as many pieces as you can. Return that number of pieces.

## Idea

The AND of a piece is never larger than the AND of the whole array, and the AND of the whole array is the AND of all pieces together, which is at most each piece's AND. So:

- If the AND of the whole array is not 0, every split with two or more pieces adds at least two copies of a positive value, so the minimum sum is reached only by keeping a single piece. The answer is 1.
- If it is 0, the minimum sum is 0 and every piece must have AND 0. Greedily close a piece as soon as its running AND becomes 0: closing early never hurts, because a shorter piece leaves more elements for the rest. Elements left over at the end (whose AND is not 0) are merged into the last closed piece, which keeps its AND at 0.

Both cases are handled by counting the greedy pieces and returning `max(count, 1)`.

## Steps

1. Start a running AND with all bits set.
2. For each element, AND it in. If the result is 0, count a piece and reset the running AND.
3. Return `max(pieces, 1)`.

## Complexity

- **Time:** O(n).
- **Space:** O(1).
