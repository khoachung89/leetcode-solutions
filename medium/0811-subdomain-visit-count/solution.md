# 811. Subdomain Visit Count

**Difficulty:** Medium · **Tags:** Array, Hash Table, String, Counting · [Problem on LeetCode](https://leetcode.com/problems/subdomain-visit-count/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Each entry gives a visit count and a domain such as `a.b.c`. A visit to a domain also counts as a visit to each of its parent domains (`b.c`, `c`). Return every domain with its total visits, as `"count domain"` strings in any order.

## Idea

The parent domains are the suffixes of the domain that start right after a dot. Add the count to every such suffix in a hash map, then format the map.

## Steps

1. Split each entry into the number and the domain.
2. Split the domain on `.`; for each start index `i`, add the count to the key formed by the parts from `i` on.
3. Return `"count domain"` for every key.

## Complexity

- **Time:** O(total length of the input), since each domain has at most 3 parts.
- **Space:** O(number of distinct domains).
