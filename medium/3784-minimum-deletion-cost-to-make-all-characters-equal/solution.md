# 3784. Minimum Deletion Cost to Make All Characters Equal

**Difficulty:** Medium · **Tags:** Array, Hash Table, String, Enumeration · [Problem on LeetCode](https://leetcode.com/problems/minimum-deletion-cost-to-make-all-characters-equal/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked
Every character of a string has a price for removing it. Remove characters so that what is left is non-empty and made of a single repeated letter, paying as little as possible.

## Idea
Whatever survives is some set of copies of one letter `c`. Every other letter must go, and there is no reason to delete a copy of `c` (deleting costs money and keeping it never hurts). So choosing `c` costs `total - sum(cost of c)`. Minimising that means keeping the letter whose copies have the largest summed cost.

## Steps
1. Sum the costs of each character and the total cost.
2. Return `total - max(per-character sum)`.

## Complexity
- **Time:** O(n), one pass plus a scan over at most 26 letters.
- **Space:** O(1) beyond the input (one sum per letter).
