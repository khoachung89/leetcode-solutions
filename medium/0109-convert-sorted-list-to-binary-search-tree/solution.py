from typing import Optional

from structures import ListNode, TreeNode


class Solution:
    def sortedListToBST(self, head: Optional[ListNode]) -> Optional[TreeNode]:
        n = 0
        node = head
        while node:
            n += 1
            node = node.next

        cur = head  # next list node to place; consumed in inorder order

        def build(lo: int, hi: int) -> Optional[TreeNode]:
            """Balanced BST for list positions lo..hi (inclusive), built in inorder."""
            nonlocal cur
            if lo > hi:
                return None
            mid = (lo + hi) // 2
            left = build(lo, mid - 1)  # consumes positions lo..mid-1
            root = TreeNode(cur.val)  # cur is now exactly position mid
            cur = cur.next
            root.left = left
            root.right = build(mid + 1, hi)  # consumes positions mid+1..hi
            return root

        return build(0, n - 1)  # recursion depth is only O(log n)
