# 1157. Online Majority Element In Subarray

**Difficulty:** Hard · **Tags:** Array, Binary Search, Design, Binary Indexed Tree, Segment Tree, Sqrt Decomposition, Boyer–Moore Majority Vote Algorithm · [Problem on LeetCode](https://leetcode.com/problems/online-majority-element-in-subarray/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Build a structure over a fixed array that answers many queries of the form: inside the range `[left, right]`, is there a value occurring at least `threshold` times (where `threshold` is always more than half the range length)? Return that value or `-1`.

## Idea

Two separate jobs: *find* the only value that could be the majority, then *check* it.

- **Finding:** the Boyer-Moore vote can be merged. A block summarised as `(candidate, surplus)` combines with another block by adding surpluses when the candidates agree, otherwise by cancelling the smaller surplus against the larger. If a range has a true majority, the merged candidate is that majority. A segment tree stores this pair for every node, so the candidate of any range comes from `O(log n)` merges.
- **Checking:** keep, for each value, the sorted list of positions where it occurs. Two binary searches give its exact count in `[left, right]`.

The vote can propose a wrong candidate when no majority exists, which is why the check is needed.

## Steps

1. Record the sorted position list of each value.
2. Build a segment tree whose leaves are `(arr[i], 1)` and whose inner nodes merge their children with the vote rule.
3. For a query, merge the `O(log n)` nodes covering `[left, right]` to get a candidate.
4. Count the candidate's positions inside the range with `lowerBound(right + 1) - lowerBound(left)`.
5. Return the candidate if the count reaches `threshold`, else `-1`.

## Complexity

- **Time:** O(n) to build; O(log n) per query (tree walk plus two binary searches).
- **Space:** O(n) for the tree and the position lists.
