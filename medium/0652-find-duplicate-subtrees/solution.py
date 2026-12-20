from typing import List, Optional

from structures import TreeNode


class Solution:
    def findDuplicateSubtrees(self, root: Optional[TreeNode]) -> List[Optional[TreeNode]]:
        # Give every distinct subtree shape an integer id: the key of a subtree is
        # (id of left subtree, value, id of right subtree); the empty tree has id 0.
        ids = {}  # key -> id
        count = {}  # id -> how many subtrees have that shape
        node_id = {None: 0}
        result = []
        # Iterative post-order: reverse a root-right-left preorder so children come first.
        order, stack = [], [root] if root else []
        while stack:
            node = stack.pop()
            order.append(node)
            if node.left:
                stack.append(node.left)
            if node.right:
                stack.append(node.right)
        for node in reversed(order):
            key = (node_id[node.left], node.val, node_id[node.right])
            if key not in ids:
                ids[key] = len(ids) + 1
            sid = ids[key]
            node_id[node] = sid
            count[sid] = count.get(sid, 0) + 1
            if count[sid] == 2:  # report each shape once, on its second sighting
                result.append(node)
        return result
