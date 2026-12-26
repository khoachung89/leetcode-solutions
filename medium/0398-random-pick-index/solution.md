# 398. Random Pick Index

**Difficulty:** Medium · **Tags:** Hash Table, Math, Reservoir Sampling, Randomized · [Problem on LeetCode](https://leetcode.com/problems/random-pick-index/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Given an integer array that may contain duplicates, build an object whose `pick(target)` returns an index `i` with `nums[i] == target`, chosen uniformly among all such indexes. The target always occurs in the array.

## Idea

There are two good answers, trading memory for time.

**Index map (our solution).** In the constructor, walk the array once and record, for every value, the list of indexes where it occurs. Then `pick(target)` is a single random choice from `target`'s list: each matching index occupies one slot of the list, so each is equally likely. Preprocessing is O(n) time and memory; each pick is O(1). This is the practical choice when `pick` is called many times on the same array.

**Reservoir sampling (the O(1)-memory variant).** Store only the array. On each `pick`, scan it and count the matches seen so far; at the k-th match, take its index with probability `1/k`. The same telescoping argument as in [382. Linked List Random Node](https://leetcode.com/problems/linked-list-random-node/) shows every match ends up chosen with probability `1/m` for `m` matches. Each pick then costs O(n) time but no extra memory, and it also works when the data is a stream that cannot be indexed.

Choosing between them is the real lesson: preprocessing pays off for many queries; streaming wins when memory is the constraint.

The tests check single picks with `{"$oneOf": [...]}` and `$sample` cases that call `pick` tens of thousands of times and check that every matching index comes up about equally often, with a loose bound so a correct solution practically never fails.

## Steps

1. Constructor: for each `i`, append `i` to `where[nums[i]]`.
2. `pick(target)`: `idxs = where[target]`; return `idxs[random index in 0..len-1]`.

## Complexity

- **Time:** O(n) to build, O(1) per `pick`.
- **Space:** O(n) for the map (the reservoir variant uses O(1) extra space but O(n) time per `pick`).
