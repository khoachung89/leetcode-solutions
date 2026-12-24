# 3636. Threshold Majority Queries

**Difficulty:** Hard · **Tags:** Array, Hash Table, Binary Search, Divide and Conquer, Counting, Prefix Sum · [Problem on LeetCode](https://leetcode.com/problems/threshold-majority-queries/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

For many index ranges, report the value that occurs most often inside the range (smallest value on a tie), but only if its count reaches the query's threshold; otherwise report `-1`.

## Idea

The threshold does not change which value wins: the answer is the range's mode (smallest on ties), and the threshold only decides between that mode and `-1`. So the task is "range mode", which has no segment-tree merge. Mo's algorithm answers offline range queries by moving the two ends one step at a time while a frequency table is kept up to date. Adding an element updates the best (count, value) pair in O(1), but removing one cannot tell what the new best is. The *rollback* variant avoids removals: queries whose left end lies in the same block share a right end that only grows; the few positions between the query's left end and the block's end are added temporarily, read, and then undone. Values are compressed to ranks so that "smaller rank" means "smaller value".

## Steps

1. Compress the values to ranks `0..d-1` (rank order equals value order).
2. Pick a block size of about `sqrt(n)`. A query that starts and ends inside one block is counted directly and the counts are undone.
3. Group the other queries by the block of their left end and sort each group by right end.
4. For each group start with the right pointer just before the next block. Extend it to each query's right end, updating the best pair.
5. Copy the best pair, add `nums[l .. blockEnd-1]`, read the answer (`best value` if its count reaches the threshold, else `-1`), then subtract those counts again.
6. After a group, clear the counts added by the right pointer.

## Complexity

- **Time:** O((n + q) * sqrt(n)) plus sorting the queries.
- **Space:** O(n + q).
