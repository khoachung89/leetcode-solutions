from typing import List, Optional

from structures import ListNode


class Solution:
    def nextLargerNodes(self, head: Optional[ListNode]) -> List[int]:
        vals = []
        while head:
            vals.append(head.val)
            head = head.next
        ans = [0] * len(vals)
        stack = []  # indices still waiting for a larger value; their values decrease
        for i, v in enumerate(vals):
            while stack and vals[stack[-1]] < v:
                ans[stack.pop()] = v
            stack.append(i)
        return ans
