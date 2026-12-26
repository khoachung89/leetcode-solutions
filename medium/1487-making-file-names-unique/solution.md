# 1487. Making File Names Unique

**Difficulty:** Medium · **Tags:** Array, Hash Table, String · [Problem on LeetCode](https://leetcode.com/problems/making-file-names-unique/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Folders are created one after another from a list of requested names. When a name is already taken, the system appends the smallest `(k)` with `k >= 1` that makes it unused. Return the name each folder actually receives.

## Idea

A set of used names answers "is this taken?", but restarting the search for `k` at 1 every time a popular name repeats would be quadratic. So the map stores, for every name in use, the next `k` worth trying. Suffixes below that value are already known to be taken, so the search resumes where it stopped last time.

## Steps

1. Keep a map `nextK` from every name in use to the next suffix number to try (1 for a fresh name).
2. For a requested `name` not in the map, give it as is and store `nextK[name] = 1`.
3. Otherwise start at `k = nextK[name]` and increase `k` while `name(k)` is in use.
4. Give `name(k)`, set `nextK[name] = k + 1`, and register `name(k)` itself with `nextK = 1` (it can be requested later, and then it gets its own suffixes such as `name(k)(1)`).

## Complexity

- **Time:** O(L) amortized over the total length L of all names: each suffix value of a base name is skipped at most once, because `nextK` only grows.
- **Space:** O(L) for the map.
