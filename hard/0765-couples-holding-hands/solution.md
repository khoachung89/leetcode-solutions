# 765. Couples Holding Hands

**Difficulty:** Hard · **Tags:** Greedy, Depth-First Search, Breadth-First Search, Union-Find, Graph Theory · [Problem on LeetCode](https://leetcode.com/problems/couples-holding-hands/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

`n` couples sit in a row of `2n` seats; person `2k` and person `2k + 1` are a couple. Find the fewest swaps of two people so that every couple sits side by side in a seat pair `(2i, 2i + 1)`.

## Idea

Look at the seat pairs left to right. If the person in seat `2i` is not next to their partner (`row[2i] xor 1`), swap the partner into seat `2i + 1`. Each such swap fixes at least one couple and never breaks a fixed one, and it is optimal: view each seat pair as a node and each couple as an edge between the two pairs its members occupy. The graph splits into cycles, and a cycle with `c` pairs needs exactly `c - 1` swaps (one swap can increase the number of cycles by at most one). The greedy does exactly `c - 1` swaps per cycle. A position index makes finding the partner O(1).

## Steps

1. Copy the row and build `pos[person] = seat`.
2. For `i = 0, 2, 4, ...`: let `partner = row[i] xor 1`.
3. If `row[i + 1]` is not the partner, swap the partner with `row[i + 1]`, update `pos` for both people, and count the swap.
4. Return the count.

## Complexity

- **Time:** O(n): one pass with O(1) work per seat pair.
- **Space:** O(n) for the position index.
