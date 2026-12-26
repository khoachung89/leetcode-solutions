# 1177. Can Make Palindrome from Substring

**Difficulty:** Medium · **Tags:** Array, Hash Table, String, Bit Manipulation, Prefix Sum · [Problem on LeetCode](https://leetcode.com/problems/can-make-palindrome-from-substring/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Each query names a substring and a budget `k`. We may rearrange the substring freely and change up to `k` of its letters to any letter; decide for every query whether a palindrome can be obtained.

## Idea

Because the letters can be rearranged, only the count of each letter matters, and really only whether each count is odd or even. A palindrome allows at most one letter with an odd count. If `odd` letters have odd counts, one change turns one odd letter into another odd letter, fixing two at once, so `odd / 2` changes (rounded down) are needed; the one left over, if any, goes in the middle.

The parity of all 26 counts fits in a 26-bit mask, and parities combine with XOR. With prefix masks `prefix[i]` for `s[0..i)`, the mask of `s[l..r]` is `prefix[r + 1] XOR prefix[l]`, so each query costs a single XOR and a popcount.

## Steps

1. Build `prefix[0] = 0`, `prefix[i + 1] = prefix[i] XOR (1 << letter(s[i]))`.
2. For a query `(l, r, k)` take `mask = prefix[r + 1] XOR prefix[l]` and `odd = popcount(mask)`.
3. Answer `odd / 2 <= k`.

## Complexity

- **Time:** O(n + q), with popcount on a 26-bit number treated as constant.
- **Space:** O(n) for the prefix masks.
