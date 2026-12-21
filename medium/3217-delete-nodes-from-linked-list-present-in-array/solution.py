from typing import List, Optional

from structures import ListNode


class Solution:
    def modifiedList(self, nums: List[int], head: Optional[ListNode]) -> Optional[ListNode]:
        remove = set(nums)
        dummy = ListNode(0, head)  # a node before the head, so removing the head is not a special case
        prev = dummy
        while prev.next is not None:
            if prev.next.val in remove:
                prev.next = prev.next.next  # unlink; stay on prev to check the new next node
            else:
                prev = prev.next
        return dummy.next
