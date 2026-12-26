# 1105. Filling Bookcase Shelves

**Difficulty:** Medium · **Tags:** Array, Dynamic Programming · [Problem on LeetCode](https://leetcode.com/problems/filling-bookcase-shelves/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Books with given widths and heights must go onto shelves of a fixed width, in their given order. Each shelf is as tall as its tallest book. Choose where to start new shelves so the total height of the bookcase is as small as possible.

## Idea

Because order is fixed, a layout is just a way to cut the sequence into consecutive groups. Look at the **last** shelf: it holds some suffix `books[j..i-1]` of the first `i` books, and the rest is an optimal layout of the first `j` books. So with `dp[i]` = minimum height for the first `i` books,
`dp[i] = min over valid j of dp[j] + max height of books[j..i-1]`, where valid means the group's widths fit. Walking `j` backwards from `i - 1` lets us keep the running width and running max height, and stop as soon as the width overflows.

Greedily filling each shelf fails: sometimes a short book should start the next shelf so a tall one does not raise two shelves.

## Steps

1. `dp[0] = 0`, every other entry infinity.
2. For `i = 1..n`: walk `j` from `i - 1` down to 0, adding `books[j]`'s width and updating the max height. Stop when the width exceeds the shelf; otherwise `dp[i] = min(dp[i], dp[j] + height)`.
3. Return `dp[n]`.

## Complexity

- **Time:** O(n * k) where k is the most books one shelf can hold, O(n^2) in the worst case.
- **Space:** O(n).
