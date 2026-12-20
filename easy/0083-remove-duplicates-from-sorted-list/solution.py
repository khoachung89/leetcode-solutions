from typing import Optional

from structures import ListNode


class Solution:
    def deleteDuplicates(self, head: Optional[ListNode]) -> Optional[ListNode]:
        node = head
        while node and node.next:
            if node.next.val == node.val:
                node.next = node.next.next  # unlink the copy, stay on node
            else:
                node = node.next
        return head
