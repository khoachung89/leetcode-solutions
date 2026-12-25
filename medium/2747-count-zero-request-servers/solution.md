# 2747. Count Zero Request Servers

**Difficulty:** Medium · **Tags:** Array, Hash Table, Sliding Window, Sorting · [Problem on LeetCode](https://leetcode.com/problems/count-zero-request-servers/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Each log entry says a server got a request at some time. For every query time `q`, count how many of the `n` servers got no request at all during the inclusive interval `[q - x, q]`.

## Idea

Answer the queries offline in increasing order of time. Then the window `[q - x, q]` only ever slides to the right over the logs sorted by time, so two pointers can add the logs that enter and remove the logs that leave. Keep a count of requests per server and the number of servers whose count is positive; the answer is `n` minus that number.

## Steps

1. Sort the logs by time; sort the query indices by query value.
2. For each query `q` in that order:
   - move the right pointer over every log with time `<= q`, increasing its server's count (a count going 0 to 1 adds an active server);
   - move the left pointer over every log with time `< q - x`, decreasing its server's count (a count going 1 to 0 removes an active server);
   - store `n - active` at the query's original index.

## Complexity

- **Time:** O(L log L + Q log Q + n) for L logs and Q queries; each log enters and leaves the window once.
- **Space:** O(n + L + Q).
