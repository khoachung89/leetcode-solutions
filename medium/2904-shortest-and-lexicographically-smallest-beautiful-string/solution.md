# 2904. Shortest and Lexicographically Smallest Beautiful String

**Difficulty:** Medium · **Tags:** String, Sliding Window · [Problem on LeetCode](https://leetcode.com/problems/shortest-and-lexicographically-smallest-beautiful-string/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

In a binary string, look at the substrings that contain exactly `k` ones. Return the shortest of them, breaking ties by the lexicographically smallest; return an empty string if there is none.

## Idea

A shortest window with `k` ones must start and end on a `1`, so it is exactly the span from one `1` to the `1` that comes `k - 1` ones later. A sliding window finds these spans: grow the right end, and while the window has too many ones or starts with a `0`, move the left end. Whenever the window holds exactly `k` ones, compare it with the best answer by length, then lexicographically. A window that ends on a `0` is never better than the one that ended on the last `1`, so no special care is needed.

## Steps

1. `left = 0`, `ones = 0`, `best = ""`.
2. For each `right`: add `s[right]` to the count.
3. While `ones > k` or `s[left] == '0'`, remove `s[left]` and advance `left`.
4. If `ones == k`, compare `s[left..right]` with `best` by (length, string) and keep the smaller.
5. Return `best`.

## Complexity

- **Time:** O(n^2) in the worst case because of the substring comparisons (O(n) window moves plus O(n) per comparison); `n <= 100` here.
- **Space:** O(n) for the best substring.
