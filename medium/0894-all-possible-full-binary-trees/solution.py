from typing import Dict, List, Optional

from structures import TreeNode


class Solution:
    def allPossibleFBT(self, n: int) -> List[Optional[TreeNode]]:
        memo: Dict[int, List[TreeNode]] = {1: [TreeNode(0)]}

        def build(k: int) -> List[TreeNode]:
            if k % 2 == 0:
                return []  # a full binary tree always has an odd number of nodes
            if k not in memo:
                trees = []
                for left in range(1, k - 1, 2):  # odd sizes for the left subtree
                    for l in build(left):
                        for r in build(k - 1 - left):
                            # Subtrees are shared between results; they are never modified.
                            trees.append(TreeNode(0, l, r))
                memo[k] = trees
            return memo[k]

        return build(n)
