# 4077. Minimize Inversions in a Prefix Tree

**Difficulty:** Hard · **Tags:** Array, String, Trie, Dynamic Programming, Bitmask, Sorting · [Problem on LeetCode](https://leetcode.com/problems/minimize-inversions-in-a-prefix-tree/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked
Put the words in a trie and choose, at every node, the order in which its children are visited. The pre-order list of word indices is compared with a target order; return the fewest inversions (pairs out of target order) any choice of child orders can give.

## Idea
Replace every word by its position in `target`; we count pairs that are out of increasing order. In a pre-order traversal every subtree is one contiguous block, so the inversions split cleanly:
- inversions inside each child's block (decided independently, recursively),
- inversions between the node's own word (it always comes first) and the words below it: the number of smaller positions in the subtree, which is fixed,
- inversions between two children's blocks, which depend only on which block comes first: placing block `A` before block `B` costs the number of pairs `a > b` with `a ∈ A, b ∈ B`; the reverse order costs `|A|·|B|` minus that.

So at each node we must order at most 10 children (letters `a`–`j`) to minimise a sum of pairwise costs. With ≤ 10 items a bitmask DP over "which children are already placed" is exact: `dp[mask ∪ {j}] = min(dp[mask] + Σ_{i∈mask} w[i][j])`. Each node returns the sorted list of positions in its subtree, which makes the pairwise counts a two-pointer merge.

## Steps
1. Map each index to its position in `target`; build the trie and mark the node of each word with that position.
2. Post-order DFS. For a node with children lists `L_1..L_c` (each sorted):
   - if `c ≥ 2`, count `w[i][j]` (pairs `x ∈ L_i`, `y ∈ L_j`, `x > y`) with two pointers and set `w[j][i] = |L_i|·|L_j| - w[i][j]`;
   - precompute `add[j][mask] = Σ_{i∈mask} w[i][j]` by peeling the lowest bit, run the bitmask DP and add `dp[full]` to the answer;
   - merge the children lists; if the node holds a word at position `p`, add the count of positions `< p` and insert `p`.
3. Return the accumulated total.

## Complexity
- **Time:** O(T + Σ c·size + Σ 2^c·c), where T ≤ 20n is the trie size; the bitmask part is bounded because nodes with many children need many words below them.
- **Space:** O(T + 2^10·10).
