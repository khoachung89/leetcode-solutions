# 2076. Process Restricted Friend Requests

**Difficulty:** Hard · **Tags:** Union-Find, Graph Theory · [Problem on LeetCode](https://leetcode.com/problems/process-restricted-friend-requests/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

People form friend groups: friendship is transitive through chains. Some pairs must never end up in the same group, directly or indirectly. Requests arrive in order; accept a request (and merge the two groups) only if no forbidden pair would share a group afterwards, and report for each request whether it was accepted.

## Idea

Groups are connected components, so a union-find structure tracks them. Accepting a request between groups `A` and `B` is only dangerous if some restricted pair has one person in `A` and the other in `B`. So before each merge, look up the roots of both people of every restriction and compare them with the two roots being joined. Requests inside one group change nothing and are always accepted.

## Steps

1. Initialise union-find with every person as their own root.
2. For a request `(u, v)` find roots `ru` and `rv`. If equal, answer `true`.
3. Otherwise scan the restrictions: if a pair `(x, y)` has roots `{ru, rv}` (in either order), answer `false` and do not merge.
4. If no restriction blocks it, merge the roots and answer `true`.

## Complexity

- **Time:** O(q · r · α(n)) for `q` requests and `r` restrictions (both at most 1000, so about a million finds).
- **Space:** O(n) for the parent array.
