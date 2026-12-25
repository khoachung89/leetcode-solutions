# 868. Binary Gap

**Difficulty:** Easy · **Tags:** Bit Manipulation · [Problem on LeetCode](https://leetcode.com/problems/binary-gap/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Look at the binary form of a positive integer and return the largest distance between two 1 bits that have only 0s between them (0 if there are fewer than two 1 bits).

## Idea

"Adjacent 1s" means consecutive 1 bits in reading order, so we only need the position of the previous 1 while scanning. Shift the number right one bit at a time; whenever the lowest bit is 1, the distance to the previously seen 1 is a candidate, and this position becomes the new "previous".

## Steps

1. `last = -1`, `best = 0`, `pos = 0`.
2. While `n > 0`: if the lowest bit is 1, update `best` with `pos - last` (when `last >= 0`) and set `last = pos`.
3. Shift `n` right and increase `pos`.
4. Return `best`.

## Complexity

- **Time:** O(log n), one step per bit.
- **Space:** O(1).
