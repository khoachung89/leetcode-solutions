from typing import List, Optional

from structures import ListNode


class Solution:
    def numComponents(self, head: Optional[ListNode], nums: List[int]) -> int:
        wanted = set(nums)
        count = 0
        node = head
        while node:
            # A component ends here: this node is wanted and the next one is not.
            if node.val in wanted and (node.next is None or node.next.val not in wanted):
                count += 1
            node = node.next
        return count
