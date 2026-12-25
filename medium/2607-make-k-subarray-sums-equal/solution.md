# 2607. Make K-Subarray Sums Equal

**Difficulty:** Medium · **Tags:** Array, Math, Greedy, Sorting, Number Theory · [Problem on LeetCode](https://leetcode.com/problems/make-k-subarray-sums-equal/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

The array is circular. With unit increments and decrements, make every window of `k` consecutive elements have the same sum, using as few operations as possible.

## Idea

Two neighbouring windows differ by dropping `arr[i]` and adding `arr[i + k]`, so equal sums mean `arr[i] == arr[(i + k) % n]` for every `i`. Following `i -> i + k` around the circle visits exactly the indices congruent to `i` modulo `g = gcd(n, k)`, so the array splits into `g` classes `start, start + g, start + 2g, ...` that must each become constant. The cheapest way to make a group of numbers equal by unit steps is to move them all to their median.

## Steps

1. `g = gcd(n, k)`.
2. For each `start` in `0..g-1`, collect `arr[start], arr[start + g], ...`, sort it, take the middle element as the median.
3. Add `|x - median|` over the group to the total (64-bit).
4. Return the total.

## Complexity

- **Time:** O(n log n) for sorting the groups.
- **Space:** O(n) for the groups.
