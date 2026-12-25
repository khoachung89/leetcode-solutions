# 2502. Design Memory Allocator

**Difficulty:** Medium · **Tags:** Array, Hash Table, Design, Simulation · [Problem on LeetCode](https://leetcode.com/problems/design-memory-allocator/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Simulate a row of `n` memory units. `allocate(size, mID)` must reserve the leftmost stretch of `size` consecutive free units for the id `mID` and return where it starts (or -1 if none fits); `freeMemory(mID)` releases every unit held by that id, possibly across several blocks, and returns how many units it released.

## Idea

The memory is small (at most 1000 units and 1000 calls), so a direct simulation is fast enough: keep an array `mem` where `mem[i]` is the id owning unit `i`, or 0 when it is free. To allocate, walk left to right counting the current run of free units; the first moment that run reaches `size`, the block ending here is the leftmost one that fits. Freeing is a single pass that clears every unit tagged with the id. Because the same id can be allocated several times, tagging units with the id (rather than storing one block per id) makes freeing all of them automatic.

## Steps

1. Constructor: `mem = [0] * n`.
2. `allocate(size, mID)`: set `run = 0`; for each index `i`, `run = run + 1` if `mem[i] == 0`, else `run = 0`. When `run == size`, fill `mem[i - size + 1 .. i]` with `mID` and return `i - size + 1`. If the loop ends, return -1.
3. `freeMemory(mID)`: for each `i` with `mem[i] == mID`, set it to 0 and count it; return the count.

## Complexity

- **Time:** O(n) per call.
- **Space:** O(n) for the owner array.
