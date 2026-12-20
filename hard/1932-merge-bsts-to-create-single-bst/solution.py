from typing import List, Optional

from structures import TreeNode


class Solution:
    def canMerge(self, trees: List[TreeNode]) -> Optional[TreeNode]:
        roots = {t.val: t for t in trees}  # root value -> tree (root values are distinct)
        leaves = set()  # every leaf value of every tree
        for t in trees:
            if t.left:
                leaves.add(t.left.val)
            if t.right:
                leaves.add(t.right.val)

        # The final root is the only tree whose root value is nobody's leaf.
        root = next((t for t in trees if t.val not in leaves), None)
        if root is None:
            return None
        del roots[root.val]

        # Walk down with the open interval (lo, hi) every node must fit in; when a leaf
        # matches a waiting tree's root, graft that tree's children onto the leaf.
        stack = [(root, float("-inf"), float("inf"))]
        while stack:
            node, lo, hi = stack.pop()
            if not lo < node.val < hi:
                return None
            if node.left is None and node.right is None and node.val in roots:
                sub = roots.pop(node.val)
                node.left, node.right = sub.left, sub.right
            if node.left:
                stack.append((node.left, lo, node.val))
            if node.right:
                stack.append((node.right, node.val, hi))

        # Every tree must have been used exactly once.
        return root if not roots else None
