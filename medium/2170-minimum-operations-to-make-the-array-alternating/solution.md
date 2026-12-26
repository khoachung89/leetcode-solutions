# 2170. Minimum Operations to Make the Array Alternating

**Difficulty:** Medium · **Tags:** Array, Hash Table, Greedy, Counting · [Problem on LeetCode](https://leetcode.com/problems/minimum-operations-to-make-the-array-alternating/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Change as few entries as possible (each change sets one entry to any positive value) so that every even position holds one value, every odd position holds one value, and the two values differ.

## Idea

The even positions and the odd positions are independent groups. Within a group, keeping the most frequent value minimises changes: every other entry must change. The only interaction is the rule that the two kept values differ. If the two groups' favourite values are different, keep both. If they are the same, one group must fall back to its second most frequent value (or to a fresh value, count 0), and we try both choices. So only the two best (value, count) pairs per group matter.

## Steps

1. Count values on even indexes and on odd indexes separately.
2. For each group take the top two counts (pad with count 0 when a group has fewer distinct values).
3. If the top values differ, answer `n - evenTop - oddTop`.
4. Otherwise answer `n - max(evenTop + oddSecond, evenSecond + oddTop)`.

## Complexity

- **Time:** O(n), counting plus one scan per map.
- **Space:** O(n) for the two frequency maps.
