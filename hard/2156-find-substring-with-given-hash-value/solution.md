# 2156. Find Substring With Given Hash Value

**Difficulty:** Hard · **Tags:** String, Sliding Window, Rolling Hash, Hash Function · [Problem on LeetCode](https://leetcode.com/problems/find-substring-with-given-hash-value/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

A polynomial hash weights the j-th character of a string (letters valued 1 to 26) by `power^j` and reduces the sum modulo `modulo`. Return the first substring of length `k` whose hash equals a given value; one is guaranteed to exist.

## Idea

Recomputing each window's hash costs O(k), so O(n·k) overall. A rolling hash updates in O(1), but the usual left-to-right roll would need to *divide* by `power` when the leftmost character (weight 1) leaves, and division modulo a possibly non-prime `modulo` is not available.

Roll the other way. Moving the window one step **left** multiplies every weight by `power` (a plain multiplication), the new character enters with weight 1, and the character that falls off the right end had weight `power^k`, which we subtract. No inverse is needed. Since we want the *first* match, scan from the right end and remember the last (leftmost) index that matches.

## Steps

1. Precompute `pk = power^k mod modulo`.
2. For `i` from `n - 1` down to 0: `h = (h * power + val(s[i])) mod modulo`.
3. If `i + k < n`, subtract `val(s[i + k]) * pk` and normalise into `[0, modulo)`.
4. When the window `[i, i + k)` is complete and `h == hashValue`, record `best = i`.
5. Return `s[best : best + k]`.

Products reach about 10^18: fine for 64-bit integers in C#, but JavaScript needs `BigInt`.

## Complexity

- **Time:** O(n + k).
- **Space:** O(1) besides the output.
