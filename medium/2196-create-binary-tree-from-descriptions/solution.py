from typing import List, Optional

from structures import TreeNode


class Solution:
    def createBinaryTree(self, descriptions: List[List[int]]) -> Optional[TreeNode]:
        nodes = {}  # value -> node, created on first sight
        children = set()  # values that appear as someone's child

        def get(v: int) -> TreeNode:
            if v not in nodes:
                nodes[v] = TreeNode(v)
            return nodes[v]

        for parent, child, is_left in descriptions:
            p, c = get(parent), get(child)
            if is_left:
                p.left = c
            else:
                p.right = c
            children.add(child)
        # The root is the only parent value that is never a child.
        for parent, _, _ in descriptions:
            if parent not in children:
                return nodes[parent]
        return None
