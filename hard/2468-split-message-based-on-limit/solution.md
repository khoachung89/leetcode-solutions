# 2468. Split Message Based on Limit

**Difficulty:** Hard · **Tags:** String, Enumeration · [Problem on LeetCode](https://leetcode.com/problems/split-message-based-on-limit/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Cut a message into parts and append to each one a suffix `<i/k>` (part number and total), so that every finished part has length exactly `limit`, except the last, which may be shorter. Use as few parts as possible, or return an empty list if it cannot be done.

## Idea

Everything hinges on `k`, the number of parts: once `k` is known, the suffix of part `i` has length `3 + len(i) + len(k)`, so part `i` carries `limit - 3 - len(i) - len(k)` characters of text and the split is forced.

So try `k = 1, 2, 3, ...` and stop at the first `k` whose total room is enough:

`room(k) = k * (limit - 3 - len(k)) - (len(1) + len(2) + ... + len(k))`

The digit total is kept as a running sum, so each candidate costs O(1). Room is **not** monotonic in `k`: when `k` gains a digit, every part loses a character, so a smaller count can fail while a larger one works (30 characters with limit 8 fail at 9 parts but fit in 21). That is why we scan instead of binary searching.

When `3 + 2 * len(k) >= limit`, even part 1 has no room left, and larger `k` only makes it worse: return `[]`. Otherwise each part carries at least one character, so the scan ends by `k = n`.

The first `k` that fits also makes the last part non-empty: with `k - 1` parts the room was too small, and the first `k - 1` parts under the new `k` have no more room than that.

## Steps

1. For `k = 1, 2, ...`: add `len(k)` to the digit total; if `3 + 2 * len(k) >= limit` return `[]`; if `room(k) >= n` stop.
2. For `i = 1 .. k`, build the suffix `<i/k>`, take the next `limit - len(suffix)` characters (fewer for the last part) and append the suffix.

## Complexity

- **Time:** O(n + k * log k): at most `n` candidates, each O(1), then building `k` parts whose texts add up to `n` characters and whose suffixes have O(log k) characters each.
- **Space:** O(n + k * log k) for the output; O(1) extra.
