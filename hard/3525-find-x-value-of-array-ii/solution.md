# 3525. Find X Value of Array II

**Difficulty:** Hard · **Tags:** Array, Math, Segment Tree · [Problem on LeetCode](https://leetcode.com/problems/find-x-value-of-array-ii/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

The array receives point updates that stay in effect. After each update, a query gives a start index `start` and a remainder `x`: count the non-empty prefixes of `nums[start..]` whose product leaves remainder `x` modulo `k` (`k` is at most 5).

## Idea

Each query is about all prefixes of a suffix, and the array changes between queries, so we want a structure that answers "how many prefixes of this range have product `≡ r`" for every `r` at once and supports point updates. A segment tree does it if each node stores two things:

- `prod`: the product of its segment modulo `k`;
- `cnt[r]`: how many prefixes of its segment have product `≡ r`.

Two adjacent segments `A` then `B` combine easily. The prefixes of `A·B` are the prefixes of `A`, plus `A` followed by a prefix of `B`, whose product is `prod(A)·p`. So `cnt[r]` starts as `A.cnt[r]`, and each `B.cnt[r]` is added to `cnt[prod(A)·r mod k]`. The merge is not commutative, so the query has to combine the covering nodes from left to right.

## Steps

1. Build an iterative segment tree. A leaf with value `v` has `prod = v mod k` and `cnt[v mod k] = 1`.
2. For each query, replace the leaf at `index` and recompute its ancestors.
3. Collect the nodes covering `[start, n-1]` in left-to-right order (left-side nodes, then right-side nodes reversed) and fold them with the merge above, starting from the identity (`prod = 1 mod k`, all counts 0).
4. The answer is the folded `cnt[x]`.

## Complexity

- **Time:** O((n + q)·k·log n).
- **Space:** O(n·k) for the tree.
