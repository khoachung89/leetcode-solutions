# 519. Random Flip Matrix

**Difficulty:** Medium · **Tags:** Hash Table, Math, Reservoir Sampling, Randomized · [Problem on LeetCode](https://leetcode.com/problems/random-flip-matrix/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

An `m x n` grid starts with every cell at 0. Design an object whose `flip()` picks a cell still at 0, uniformly at random among all such cells, sets it to 1 and returns its `[row, col]`; `reset()` puts every cell back to 0. The grid can hold up to 10^8 cells, while the number of calls is small, so the solution should cost memory per call, not per cell, and should call the random generator as little as possible.

## Idea

Number the cells `0 .. m*n-1`. If we had an array `a` of the cells still free, a flip would be one step of a Fisher-Yates shuffle: draw `k` uniformly among the first `left` slots, return `a[k]`, move the last candidate `a[left-1]` into slot `k`, and shrink `left`. Every free cell is equally likely and each flip needs a single random number.

The array is too big to build, but almost all of it is untouched: `a[i] = i` except at slots that received a moved value. So we store only those slots in a hash map and read every other slot as its own index. A flip changes at most one stored slot (and drops slot `left - 1`, which is no longer a candidate), so the map grows by at most one entry per flip. `reset()` clears the map and sets `left` back to `m*n`.

Rejection sampling (draw until a free cell comes up) is also uniform but slows down as the grid fills; picking a random index and walking to the next free cell is fast but **not** uniform.

## Steps

1. `left = m * n`, `moved = {}`.
2. `flip()`: draw `k` in `0 .. left-1`; `left -= 1`.
3. `cell = moved.get(k, k)`; then `moved[k] = moved.get(left, left)` and delete `moved[left]`.
4. Return `[cell // n, cell % n]`.
5. `reset()`: `left = m * n`, clear `moved`.

## Complexity

- **Time:** O(1) average per `flip`; `reset` is O(1) with a fresh map (O(f) to clear f entries).
- **Space:** O(f), where f is the number of flips since the last reset.
