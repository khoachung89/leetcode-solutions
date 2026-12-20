from typing import List, Optional

from structures import TreeNode


class Solution:
    def tree2str(self, root: Optional[TreeNode]) -> str:
        out: List[str] = []

        def build(node: TreeNode) -> None:
            out.append(str(node.val))
            if node.left is None and node.right is None:
                return
            # The left pair is kept even when empty, so a lone right child stays on the right.
            out.append("(")
            if node.left:
                build(node.left)
            out.append(")")
            if node.right:
                out.append("(")
                build(node.right)
                out.append(")")

        if root:
            build(root)
        return "".join(out)
