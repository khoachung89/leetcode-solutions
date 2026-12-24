# 3864. Minimum Cost to Partition a Binary String

**Difficulty:** Hard · **Tags:** String, Divide and Conquer, Prefix Sum · [Problem on LeetCode](https://leetcode.com/problems/minimum-cost-to-partition-a-binary-string/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

A binary string starts as one segment. A segment with no `1`s costs `flatCost`; a segment of length `L` with `X > 0` ones costs `L · X · encCost`. Any segment of even length may be cut into two equal halves, and cutting can be repeated on the halves. Return the cheapest total cost of the final segments.

## Idea

The allowed cuts are rigid: a segment can only be halved, so every reachable segment is a node of one fixed binary "halving tree" rooted at the whole string. For each node the choice is local: keep it as one piece, or cut it and solve the two halves independently. That gives the recursion

`best(seg) = cost(seg)` if its length is odd, otherwise `min(cost(seg), best(left half) + best(right half))`.

Halves are independent because their costs only depend on their own contents, so this divide and conquer is exact.

`cost(seg)` needs the number of ones in the segment, which a prefix-count array answers in O(1). The tree has at most `2n - 1` nodes, so the whole recursion is linear. The recursion depth is only `log2 n`.

Costs reach `10^5 · 10^5 · 10^5 = 10^15`, so use 64-bit integers (JavaScript numbers are still exact below 2^53).

## Steps

1. Build `ones[i]` = number of `1`s in `s[0:i]`.
2. `best(lo, len)`: `x = ones[lo+len] - ones[lo]`; `keep = flatCost` if `x == 0` else `len · x · encCost`.
3. If `len` is odd return `keep`; otherwise return `min(keep, best(lo, len/2) + best(lo + len/2, len/2))`.
4. Answer `best(0, n)`.

## Complexity

- **Time:** O(n): each node of the halving tree is visited once with O(1) work.
- **Space:** O(n) for the prefix counts, O(log n) recursion depth.
