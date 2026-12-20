from typing import Optional

from structures import TreeNode


class Codec:
    def serialize(self, root: Optional[TreeNode]) -> str:
        # Preorder values only: in a BST the order of keys already fixes the shape.
        out = []
        stack = [root] if root else []
        while stack:
            node = stack.pop()
            out.append(str(node.val))
            if node.right:
                stack.append(node.right)
            if node.left:
                stack.append(node.left)  # pushed last so it is visited first
        return ",".join(out)

    def deserialize(self, data: str) -> Optional[TreeNode]:
        if not data:
            return None
        values = list(map(int, data.split(",")))
        root = TreeNode(values[0])
        # Stack = the path of nodes that may still receive a right child, values decreasing upward.
        stack = [root]
        for v in values[1:]:
            node = TreeNode(v)
            parent = None
            while stack and stack[-1].val < v:
                parent = stack.pop()  # the last node smaller than v: v is its right child
            if parent:
                parent.right = node
            else:
                stack[-1].left = node  # v is smaller than everything open: left child of the top
            stack.append(node)
        return root
