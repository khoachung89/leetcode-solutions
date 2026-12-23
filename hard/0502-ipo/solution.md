# 502. IPO

**Difficulty:** Hard · **Tags:** Array, Greedy, Sorting, Heap (Priority Queue) · [Problem on LeetCode](https://leetcode.com/problems/ipo/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

You start with capital `w` and may finish at most `k` projects, one after another. A project can only be started if the current capital is at least its required capital, and finishing it adds its profit (the required capital is not spent). Return the largest capital you can end with.

## Idea

Capital never decreases, so the set of affordable projects only grows over time. Given that, the greedy choice at every step is the affordable project with the largest profit: taking it makes the capital as large as possible, which in turn unlocks a superset of the projects any other choice would unlock.

To do this efficiently:

- sort projects by required capital and keep a pointer into that order;
- before each pick, move the pointer past every project whose requirement is now `<= w`, pushing its profit into a max-heap;
- pop the largest profit and add it to `w`.

If the heap is empty, no project is affordable and none ever will be, so stop early.

## Steps

1. Sort project indices by required capital.
2. Repeat up to `k` times: push the profits of all newly affordable projects into a max-heap; if the heap is empty, stop; otherwise pop the maximum and add it to `w`.
3. Return `w`.

## Complexity

- **Time:** O(n log n + k log n): sorting, plus each project enters and leaves the heap at most once.
- **Space:** O(n) for the order and the heap.
