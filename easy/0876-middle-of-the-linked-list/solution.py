from typing import Optional

from structures import ListNode


class Solution:
    def middleNode(self, head: Optional[ListNode]) -> Optional[ListNode]:
        # fast moves two steps per slow step; when fast runs out, slow is in the middle
        # (the second middle node for an even length).
        slow = fast = head
        while fast and fast.next:
            slow = slow.next
            fast = fast.next.next
        return slow
