# 535. Encode and Decode TinyURL

**Difficulty:** Medium · **Tags:** Hash Table, String, Design, Hash Function · [Problem on LeetCode](https://leetcode.com/problems/encode-and-decode-tinyurl/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Design a URL shortener: `encode` turns a long URL into a short one, and `decode` must give back the original long URL for any short URL that `encode` produced. The format of the short URL is up to us.

## Idea

The short URL only has to be a unique key into a table we keep. A running counter gives unique keys for free; writing it in base 62 (digits and both letter cases) keeps it short: 3 characters already cover more than 200,000 URLs. A second map from long URL to code makes repeated encodes of the same URL return the same short URL instead of using up new codes.

Hashing the URL or drawing random codes also works, but then collisions must be detected and retried; the counter avoids that question entirely. (A counter makes codes guessable, which a real service may want to avoid; for this problem it does not matter.)

## Steps

1. `encode(url)`: if the URL has no code yet, take `n` = number of codes issued, write `n` in base 62, and store the code in both maps. Return the fixed prefix plus the code.
2. `decode(short)`: strip the prefix and look the code up.

## Complexity

- **Time:** O(L) per call for a URL of length L (hashing it); the code itself has O(log n) characters.
- **Space:** O(total length of the URLs stored).
