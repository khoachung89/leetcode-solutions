# 767. Reorganize String

**Difficulty:** Medium · **Tags:** Hash Table, String, Greedy, Sorting, Heap (Priority Queue), Counting · [Problem on LeetCode](https://leetcode.com/problems/reorganize-string/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Rearrange the letters of a lowercase string so that no two neighbours are the same letter, and return any such arrangement, or `""` when none exists.

## Idea

A string of length `n` has `ceil(n / 2)` even positions (`0, 2, 4, ...`) and no two of them touch. If one letter occurs more than `ceil(n / 2)` times, two of its copies must be neighbours, so the answer is `""`. Otherwise an arrangement always exists, and a simple one is: write the letters into the even positions left to right, and when those run out continue with the odd positions `1, 3, 5, ...`.

Put the commonest letter first. It fits entirely into the even positions (it has at most `ceil(n / 2)` copies), so it never wraps. A later letter may wrap: its last copies on the even side sit at the far end and its first copies on the odd side start at index 1. Two of them could only touch if the letter covered every even slot from its first copy to the end *and* reached back over that point on the odd side, which takes at least `ceil(n / 2)` copies. A later letter cannot have that many, because the commonest letter already took at least as many slots before it.

## Steps

1. Count the letters; let `top` be the commonest.
2. If `count[top] > (n + 1) // 2`, return `""`.
3. Walk the letters, `top` first, writing each copy at index `i` and moving `i += 2`; when `i` passes the end, set `i = 1`.
4. Join and return.

## Complexity

- **Time:** O(n) (plus O(alphabet) to scan the counts).
- **Space:** O(n) for the result, O(alphabet) for the counts.
