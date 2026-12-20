from typing import List, Optional

from structures import TreeNode


class Solution:
    def getAllElements(self, root1: Optional[TreeNode], root2: Optional[TreeNode]) -> List[int]:
        def inorder(root: Optional[TreeNode]) -> List[int]:
            # Iterative in-order walk: a BST yields its values in sorted order.
            out, stack, node = [], [], root
            while stack or node:
                while node:
                    stack.append(node)
                    node = node.left
                node = stack.pop()
                out.append(node.val)
                node = node.right
            return out

        a, b = inorder(root1), inorder(root2)
        # Merge the two sorted lists, as in merge sort.
        res, i, j = [], 0, 0
        while i < len(a) and j < len(b):
            if a[i] <= b[j]:
                res.append(a[i])
                i += 1
            else:
                res.append(b[j])
                j += 1
        res.extend(a[i:])
        res.extend(b[j:])
        return res
