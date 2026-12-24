# 3939. Count Non Adjacent Subsets in a Rooted Tree

**Difficulty:** Hard · **Tags:** Array, Dynamic Programming, Tree, Depth-First Search · [Problem on LeetCode](https://leetcode.com/problems/count-non-adjacent-subsets-in-a-rooted-tree/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked
In a rooted tree with node values, count the non-empty sets of nodes that contain no parent-child pair and whose values add up to a multiple of `k`. Return the count modulo 10^9 + 7.

## Idea
This is the "independent set on a tree" DP (as in House Robber III) where, instead of one number per state, we keep a **distribution over sums modulo `k`**.

For each node `v` keep two arrays of length `k`:
- `out[v][r]`: subsets of `v`'s subtree that leave `v` out and have sum `≡ r`;
- `in[v][r]`: subsets that take `v` and have sum `≡ r`.

A leaf starts with `out = [1 at 0]` (the empty set) and `in = [1 at nums[v] % k]`. Attaching a finished child `c` to `v`:
- if `v` is out, the child may be in or out: `out[v] = out[v] ⊛ (out[c] + in[c])`;
- if `v` is in, the child must be out: `in[v] = in[v] ⊛ out[c]`;

where `⊛` is the cyclic convolution modulo `k` (`(a ⊛ b)[(r + s) % k] += a[r]·b[s]`), because sums of independent parts add up. Since `parent[i] < i`, processing nodes from `n - 1` down to `1` always finishes a child before it is merged into its parent, so no explicit DFS is needed. The answer is `out[0][0] + in[0][0] - 1` (removing the empty set).

Values up to 10^9 only matter modulo `k`. In JavaScript the products of two residues modulo 10^9 + 7 exceed 2^53, so they are multiplied with BigInt.

## Steps
1. Initialise `out[v]` and `in[v]` for every node.
2. For `c = n - 1` down to `1`: merge `c` into `parent[c]` with the two convolutions above.
3. Return `(out[0][0] + in[0][0] - 1) mod 10^9 + 7`.

## Complexity
- **Time:** O(n·k²): one pair of convolutions per edge.
- **Space:** O(n·k).
