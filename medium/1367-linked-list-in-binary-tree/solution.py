from typing import Optional

from structures import ListNode, TreeNode


class Solution:
    def isSubPath(self, head: Optional[ListNode], root: Optional[TreeNode]) -> bool:
        # The list is the pattern: copy its values and build the KMP failure table.
        pat = []
        while head:
            pat.append(head.val)
            head = head.next
        m = len(pat)
        fail = [0] * m
        k = 0
        for i in range(1, m):
            while k and pat[i] != pat[k]:
                k = fail[k - 1]
            if pat[i] == pat[k]:
                k += 1
            fail[i] = k

        # DFS over the tree; each entry carries how much of the pattern
        # is matched on the path from the root down to (not including) the node.
        stack = [(root, 0)]
        while stack:
            node, k = stack.pop()
            if node is None:
                continue
            while k and node.val != pat[k]:
                k = fail[k - 1]
            if node.val == pat[k]:
                k += 1
            if k == m:
                return True
            stack.append((node.left, k))
            stack.append((node.right, k))
        return False
