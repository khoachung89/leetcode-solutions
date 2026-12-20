from typing import Optional

from structures import ListNode


class Solution:
    def deleteDuplicates(self, head: Optional[ListNode]) -> Optional[ListNode]:
        dummy = ListNode(0, head)
        prev = dummy  # last node known to be kept
        while prev.next:
            node = prev.next
            if node.next and node.next.val == node.val:
                # skip the whole run of this value
                value = node.val
                while node and node.val == value:
                    node = node.next
                prev.next = node
            else:
                prev = node
        return dummy.next
