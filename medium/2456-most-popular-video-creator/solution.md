# 2456. Most Popular Video Creator

**Difficulty:** Medium · **Tags:** Array, Hash Table, String, Sorting, Heap (Priority Queue) · [Problem on LeetCode](https://leetcode.com/problems/most-popular-video-creator/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Each video has a creator, an id and a view count. A creator's popularity is the total views of all their videos. Return every creator whose popularity is the highest, each paired with the id of their most-viewed video (the lexicographically smallest id if several tie). The pairs may be listed in any order.

## Idea

Two facts per creator are needed, and both can be maintained in one pass:

- `total[c]`: running sum of views.
- `best[c]`: the `(views, id)` of the best video so far. A new video replaces it when it has more views, or the same views and a smaller id.

After the pass, find the largest total and output `[c, best[c].id]` for every creator that reaches it. No sorting is needed: the tie-break on ids is a comparison made while scanning.

Totals can reach 10^5 videos times 10^5 views = 10^10, which does not fit a 32-bit integer; C# sums into `long` (a test case reaches 3 * 10^9 for one creator). JavaScript numbers are exact up to 2^53, so the sum is safe there.

## Steps

1. For each video `(c, id, v)`: add `v` to `total[c]`; replace `best[c]` if it is missing, `v` is larger, or `v` is equal and `id` is smaller.
2. `top = max(total)`.
3. Return `[c, best[c].id]` for each creator with `total[c] == top`.

## Complexity

- **Time:** O(n * L) where L is the longest id length (string hashing and comparisons), i.e. linear in the input size.
- **Space:** O(number of creators).
