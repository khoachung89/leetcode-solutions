# 725. Split Linked List in Parts

**Difficulty:** Medium · **Tags:** Linked List · [Problem on LeetCode](https://leetcode.com/problems/split-linked-list-in-parts/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Cut a linked list into k consecutive parts whose sizes differ by at most one, with the bigger parts first; parts may be empty when the list is shorter than k.

## Idea

Once the length L is known, the sizes are fixed: every part gets `L // k` nodes and the first `L % k` parts get one extra. Then a single walk cuts the list at those boundaries by setting the last node of each part's `next` to null.

## Steps

1. Count the length L.
2. Let `size, extra = divmod(L, k)`.
3. For each part i: record the current node as its head, step `part_len - 1` nodes (where `part_len = size + (i < extra)`), then detach the rest by setting `next` to null and continue from the old `next`.
4. Parts after the end of the list are null.

## Complexity

- **Time:** O(L + k)
- **Space:** O(k) for the result array
