# 2975. Maximum Square Area by Removing Fences From a Field

**Difficulty:** Medium · **Tags:** Array, Hash Table, Enumeration · [Problem on LeetCode](https://leetcode.com/problems/maximum-square-area-by-removing-fences-from-a-field/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

A rectangular field has its outer border plus some extra horizontal and vertical fences inside. Remove any inner fences you like and report the largest square that can be enclosed (area modulo 1e9+7), or -1 if no square is possible.

## Idea

Removing fences means any two remaining horizontal lines (border included) can become the top and bottom of a region, so every pairwise difference of horizontal positions is an achievable height. The same holds for widths. A square needs a side that is both an achievable height and an achievable width. There are at most about 600 fences per direction, so listing every pairwise gap (about 180 000 values) is cheap.

## Steps

1. Add the border lines `1` and `m` to the horizontal fences, `1` and `n` to the vertical ones.
2. Put every difference `pos[j] - pos[i]` of the horizontal positions in a hash set.
3. Enumerate the vertical differences; keep the largest one that is also in the set.
4. If none matches return -1, otherwise return `side * side mod 1e9+7` (the square of a side near 10^9 is beyond the exact-integer range of a double, so JS/TS use BigInt for the product).

## Complexity

- **Time:** O(h² + v²) for the two gap lists.
- **Space:** O(h²) for the set of horizontal gaps.
