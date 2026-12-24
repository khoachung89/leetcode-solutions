# 3049. Earliest Second to Mark Indices II

**Difficulty:** Hard · **Tags:** Array, Binary Search, Greedy, Heap (Priority Queue) · [Problem on LeetCode](https://leetcode.com/problems/earliest-second-to-mark-indices-ii/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Like the first version, but now the second's named index can be reset straight to zero, and any index whose value is zero can be marked at any second. Find the earliest second by which every index can be marked, or -1.

## Idea

Binary search the answer again. Without resets, index `i` costs `nums[i] + 1` seconds (decrements plus a mark). A reset costs 1 second plus a mark, so it only helps when `nums[i] > 1`, and it is best done at the **first** occurrence of `i`, since that leaves the most room afterwards for the mark. Each reset needs a later free second for its mark. Scan the first `t` seconds backwards with a counter of free later seconds. At a first occurrence we would like to reset; if no free second is left for the mark, we may instead drop the cheapest reset chosen so far (kept in a min-heap) when the current value is larger: dropping it returns its reset second and its mark second. At the end, the free seconds must cover the cost of all indices that were not reset.

## Steps

1. Record the first occurrence of each index.
2. Binary search `t` in `[n, m]`.
3. Check `t`: go from second `t` down to 1. A second that is not a useful first occurrence (or whose value is at most 1) becomes free.
4. At a useful first occurrence: if a free later second exists, reset here, push the value to the heap, use one free second for the mark and subtract `nums[i] + 1` from the slow cost. Otherwise swap with the smallest heap value if it is smaller, or else treat the second as free.
5. The check passes when the free seconds are at least the remaining slow cost.

## Complexity

- **Time:** O(m log m · log m): each check is O(m log n)
- **Space:** O(n)
