from typing import List, Optional

from structures import ListNode


class Solution:
    def splitListToParts(self, head: Optional[ListNode], k: int) -> List[Optional[ListNode]]:
        length = 0
        node = head
        while node:
            length += 1
            node = node.next
        size, extra = divmod(length, k)  # the first `extra` parts get one more node

        parts = []
        node = head
        for i in range(k):
            parts.append(node)
            part_len = size + (1 if i < extra else 0)
            for _ in range(part_len - 1):
                node = node.next
            if node and part_len > 0:
                node.next, node = None, node.next
        return parts
