from typing import List, Optional

from structures import TreeNode


class Solution:
    def constructFromPrePost(self, preorder: List[int], postorder: List[int]) -> Optional[TreeNode]:
        pos = {v: i for i, v in enumerate(postorder)}

        def build(pre_lo: int, post_lo: int, size: int) -> Optional[TreeNode]:
            if size == 0:
                return None
            root = TreeNode(preorder[pre_lo])
            if size == 1:
                return root
            # preorder[pre_lo + 1] is the root of the left subtree; it is the last of that
            # subtree in postorder, which tells the subtree's size.
            left_size = pos[preorder[pre_lo + 1]] - post_lo + 1
            root.left = build(pre_lo + 1, post_lo, left_size)
            root.right = build(pre_lo + 1 + left_size, post_lo + left_size, size - 1 - left_size)
            return root

        return build(0, 0, len(preorder))
