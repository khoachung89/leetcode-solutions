# 2350. Shortest Impossible Sequence of Rolls

**Difficulty:** Hard · **Tags:** Array, Hash Table, Greedy · [Problem on LeetCode](https://leetcode.com/problems/shortest-impossible-sequence-of-rolls/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

A `k`-sided die was rolled several times. Find the shortest length `L` such that some sequence of `L` faces does not appear as a subsequence (not necessarily contiguous) of the rolls.

## Idea

Cut the rolls greedily into blocks: a block ends at the first moment it contains every face `1..k`. Say this produces `c` complete blocks, followed by an incomplete tail.

- Every sequence of length `c` is a subsequence: take its first face from block 1, its second from block 2, and so on, since each block holds every face.
- Some sequence of length `c + 1` is not. Build it backwards from the greedy cuts: the last face of each complete block is the face that completed it, appearing there for the first time; pick that face as the sequence item for that block, and a face missing from the tail as the last item. By induction, any match places item `i` no earlier than the end of block `i` (the rolls left after block `i - 1` contain that face only at the block's last position), so after `c` items only the tail remains, and it lacks the last item.

So the answer is `c + 1`. Counting blocks needs only a set that is cleared whenever it reaches size `k`.

## Steps

1. Keep a set `seen` and a counter `complete = 0`.
2. For each roll, add it to `seen`; when `seen` has `k` faces, increase `complete` and clear `seen`.
3. Return `complete + 1`.

## Complexity

- **Time:** O(n).
- **Space:** O(k) for the set.
