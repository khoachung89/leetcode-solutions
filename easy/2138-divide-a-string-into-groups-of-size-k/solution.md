# 2138. Divide a String Into Groups of Size k

**Difficulty:** Easy · **Tags:** String, Simulation · [Problem on LeetCode](https://leetcode.com/problems/divide-a-string-into-groups-of-size-k/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Cut a string into consecutive pieces of length `k`. If the last piece is shorter than `k`, pad it on the right with a given fill character. Return the list of pieces.

## Idea

Plain chunking: step through the string `k` characters at a time. Only the final piece can be short, and padding it with `k - len(piece)` fill characters fixes it. The number of pieces is `ceil(n / k)`.

## Steps

1. For `i = 0, k, 2k, ...` while `i < n`, take `s[i : i + k]`.
2. Append `k - len(piece)` copies of `fill` (zero for every full piece).
3. Collect the pieces.

## Complexity

- **Time:** O(n + k) (the padding adds at most k - 1 characters).
- **Space:** O(n + k) for the output.
