# 28. Find the Index of the First Occurrence in a String

**Difficulty:** Easy · **Tags:** Two Pointers, String, String Matching, Z Algorithm, Knuth–Morris–Pratt Algorithm, Boyer–Moore String-Search Algorithm · [Problem on LeetCode](https://leetcode.com/problems/find-the-index-of-the-first-occurrence-in-a-string/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Return the position where a pattern string first appears inside a text string, or `-1` if it never appears.

## Idea

The simple approach tries every start position and compares character by character, which is O(n·m) in the worst case (think `"aaaa…ab"` searched in `"aaaa…a"`). Knuth–Morris–Pratt avoids re-reading text: when a mismatch happens after matching `k` characters, we already know those `k` characters, so we can jump straight to the longest shorter match that is still possible.

That jump is precomputed in the **LPS table** (longest proper prefix that is also a suffix): `lps[i]` is the length of the longest proper prefix of `needle[0..i]` that also ends at position `i`. For `"abab"` it is `[0, 0, 1, 2]`.

## Steps

1. Build `lps` for the needle. Keep `k`, the length of the current border:
   - While `k > 0` and `needle[i] != needle[k]`, fall back with `k = lps[k - 1]`.
   - If `needle[i] == needle[k]`, increase `k`. Store `lps[i] = k`.
2. Scan the haystack with the same loop, where `k` now counts how many needle characters are matched:
   - On mismatch fall back with `k = lps[k - 1]`; on match increase `k`.
   - When `k == len(needle)`, the match ends at `i`, so return `i - len(needle) + 1`.
3. If the scan finishes without a full match, return `-1`.

The text pointer `i` never moves backwards, which is what makes the search linear.

## Complexity

- **Time:** O(n + m) for text length n and pattern length m. Each fallback undoes an earlier increment of `k`, so the total work is bounded.
- **Space:** O(m) for the LPS table.
