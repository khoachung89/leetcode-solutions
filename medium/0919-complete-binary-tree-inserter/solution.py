from typing import Optional

from structures import TreeNode


class CBTInserter:
    def __init__(self, root: Optional[TreeNode]):
        # All nodes in level order. In a complete tree the node at index i has its parent at
        # index (i - 1) // 2, exactly like a binary heap stored in an array.
        self.nodes = []
        queue = [root] if root else []
        for node in queue:  # the list grows while we walk it: a BFS
            self.nodes.append(node)
            queue.extend(c for c in (node.left, node.right) if c)

    def insert(self, val: int) -> int:
        node = TreeNode(val)
        i = len(self.nodes)
        parent = self.nodes[(i - 1) // 2]
        if i % 2 == 1:
            parent.left = node
        else:
            parent.right = node
        self.nodes.append(node)
        return parent.val

    def get_root(self) -> Optional[TreeNode]:
        return self.nodes[0]
